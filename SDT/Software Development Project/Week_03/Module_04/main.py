import json
from fastapi import FastAPI, Path, HTTPException, Body, Query

app = FastAPI()


# load data
def load_data():
    with open("books.json", "r") as f:
        books = json.load(f)
    return books


# save data
def save_book(book):
    with open("books.json", "w") as f:
        json.dump(book, f)


@app.get("/")
def home():
    return {"message": "Welcome to Book Management"}


# get all books


@app.get("/books")
def view_books():
    books = load_data()
    return books


# get single book by id
@app.get("/books/{book_id}")
def view_books_by_id(
    book_id: str = Path(..., description="book_id of the book", example="1")
):
    books = load_data()
    if book_id in books:
        return books[book_id]
    else:
        raise HTTPException(status_code=404, detail="No book found")


# post or create book


@app.post("/create_book")
def create_book(book: dict = Body()):
    books = load_data()
    book_id = book["book_id"]

    books[book_id] = book
    save_book(books)

    return f"book created sucessfully {book}"


# quary paramiter sort and sort by ascending and desc
from fastapi import FastAPI, Path, Query, HTTPException, Body


@app.get("/sort")
def view_sorted_books(
    sort_by: str = Query(
        "rating",
        description="Sort on the basis of pages or rating",
        example="pages",
    ),
    order: str = Query("desc", description="Choose order: asc or desc"),
):
    valid_fields = ["pages", "rating"]

    if sort_by not in valid_fields:
        raise HTTPException(
            status_code=400, detail=f"Invalid field, select from {valid_fields}"
        )

    if order not in ["asc", "desc"]:
        raise HTTPException(status_code=400, detail="Choose between asc or desc")

    books = load_data()
    sort_order = True if order == "desc" else False
    sort_books = sorted(books.values(), key=lambda x: x[sort_by], reverse=sort_order)

    return sort_books
