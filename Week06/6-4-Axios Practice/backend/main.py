import os
from typing import List, Optional

from dotenv import load_dotenv
from fastapi import Depends, FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, ConfigDict, Field
from sqlalchemy.orm import Session

import models
from database import Base, engine, get_db

load_dotenv()

# Create the tables if they don't exist yet
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Books API")

# ---------- CORS ----------
# Browsers block a page on one origin (the React app on :5173) from calling
# an API on another (this server on :8000) unless the API allows it.
origins = [
    origin.strip()
    for origin in os.getenv("CORS_ORIGINS", "http://localhost:5173").split(",")
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ---------- Pydantic schemas ----------
class BookBase(BaseModel):
    title: str = Field(min_length=1, max_length=200)
    author: str = Field(min_length=1, max_length=100)
    genre: str = Field(default="Other", max_length=50)
    price: float = Field(default=0, ge=0)
    year: Optional[int] = Field(default=None, ge=0, le=2100)


class BookCreate(BookBase):
    pass


class BookResponse(BookBase):
    id: int

    # Lets Pydantic read data straight from a SQLAlchemy object
    model_config = ConfigDict(from_attributes=True)


# ---------- Helper ----------
def get_book_or_404(book_id: int, db: Session) -> models.Book:
    book = db.query(models.Book).filter(models.Book.id == book_id).first()
    if book is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Book not found")
    return book


# ---------- Endpoints ----------
@app.get("/")
def root():
    return {"message": "Books API is running"}


@app.get("/books", response_model=List[BookResponse])
def list_books(db: Session = Depends(get_db)):
    return db.query(models.Book).order_by(models.Book.id).all()


@app.get("/books/{book_id}", response_model=BookResponse)
def get_book(book_id: int, db: Session = Depends(get_db)):
    return get_book_or_404(book_id, db)


@app.post("/books", response_model=BookResponse, status_code=status.HTTP_201_CREATED)
def create_book(payload: BookCreate, db: Session = Depends(get_db)):
    book = models.Book(**payload.model_dump())
    db.add(book)
    db.commit()
    db.refresh(book)
    return book


@app.put("/books/{book_id}", response_model=BookResponse)
def update_book(book_id: int, payload: BookCreate, db: Session = Depends(get_db)):
    book = get_book_or_404(book_id, db)
    for field, value in payload.model_dump().items():
        setattr(book, field, value)
    db.commit()
    db.refresh(book)
    return book


@app.delete("/books/{book_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_book(book_id: int, db: Session = Depends(get_db)):
    book = get_book_or_404(book_id, db)
    db.delete(book)
    db.commit()
