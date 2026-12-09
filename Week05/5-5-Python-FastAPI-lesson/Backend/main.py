from fastapi import FastAPI, Body

app = FastAPI()

BOOKS = [
    {"title": "Fourth Wing", "author": "Rebecca Yarros", "published_year": 2023},
    {"title": "On Freedom", "author": "Timothy Snyder", "published_year": 2024},
    {"title": "It Starts with Us", "author": "Colleen Hoover", "published_year": 2022},
    {"title": "The Book of Bill", "author": "Alex Hirsh", "published_year": 2024},
    {"title": "On Tyranny", "author": "Timothy Snyder", "published_year": 2017},
]

@app.get("/")
async def read_root():
    return {"message": "Hello World!"}

# 1. FIXED: Removed stray 'public' parameter
@app.get("/books/{book_title}")
async def get_book(book_title: str):
    for book in BOOKS:
        if book.get("title").casefold() == book_title.casefold():
            return book
    
    return "Book Not Found"

@app.get("/books/")
async def get_book_by_query(author: str, published_year: int):
    books_to_return = []
    for book in BOOKS:
        if book.get("author").casefold() == author.casefold() and \
           book.get("published_year") == published_year:
            books_to_return.append(book)
            
    return books_to_return

# 2. FIXED: Replaced space in route with underscore
@app.post("/books/create_book")
async def create_book(new_book: dict = Body(...)):
    BOOKS.append(new_book)
    return new_book

# 3. FIXED: Fixed route path and updated response logic
@app.put("/books/update_book/{book_title}")
async def update_book(book_title: str, updated_book: dict = Body(...)):
    for index, book in enumerate(BOOKS):
        if book.get("title").casefold() == book_title.casefold():
            BOOKS[index] = updated_book
            return {"message": "Book updated successfully", "book": updated_book}
    
    return "Book Not Found"

@app.delete("/books/delete_book/{book_title}")
async def delete_book(book_title: str):
    for index, book in enumerate(BOOKS):
        if book.get("title").casefold() == book_title.casefold():
            deleted_book = BOOKS.pop(index)
            return {"message": "Book deleted successfully", "book": deleted_book}
            
    return "Book Not Found"