from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel, Field

from dependencies import admin_dependency, auth_dependency

router = APIRouter(prefix="/books", tags=["Books"])


# ---------- Pydantic models ----------
class BookCreate(BaseModel):
    """What the client sends when creating or updating a book (no id)."""
    title: str = Field(min_length=1)
    author: str = Field(min_length=1)
    year: int = Field(ge=0, le=2100)


class Book(BookCreate):
    """What the API returns: the same fields plus an id."""
    id: int


# ---------- In-memory "database" ----------
books_db: list[Book] = [
    Book(id=1, title="The Hobbit", author="J.R.R. Tolkien", year=1937),
    Book(id=2, title="Dune", author="Frank Herbert", year=1965),
]


def find_book(book_id: int) -> Book:
    for book in books_db:
        if book.id == book_id:
            return book
    raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Book not found")


# ---------- Endpoints ----------
@router.get("", response_model=list[Book])
async def list_books(auth: str = Depends(auth_dependency)):
    return books_db


@router.get("/{book_id}", response_model=Book)
async def get_book(book_id: int, auth: str = Depends(auth_dependency)):
    return find_book(book_id)


@router.post("", response_model=Book, status_code=status.HTTP_201_CREATED)
async def create_book(payload: BookCreate, auth: str = Depends(auth_dependency)):
    new_id = max((b.id for b in books_db), default=0) + 1
    book = Book(id=new_id, **payload.model_dump())
    books_db.append(book)
    return book


@router.put("/{book_id}", response_model=Book)
async def update_book(book_id: int, payload: BookCreate, auth: str = Depends(auth_dependency)):
    book = find_book(book_id)
    updated = Book(id=book.id, **payload.model_dump())
    books_db[books_db.index(book)] = updated
    return updated


# Deleting needs both auth and admin
@router.delete("/{book_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_book(
    book_id: int,
    auth: str = Depends(auth_dependency),
    admin: str = Depends(admin_dependency),
):
    book = find_book(book_id)
    books_db.remove(book)
