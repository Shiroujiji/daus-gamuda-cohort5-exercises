import { useEffect, useState } from "react";
import api from "../api";
import BookForm from "./BookForm";
import BookList from "./BookList";
import "./BookManager.css";

// Turns an Axios error into a readable message
function getErrorMessage(err) {
  if (err.response) {
    const detail = err.response.data?.detail;
    // FastAPI validation errors (422) arrive as an array of objects
    if (Array.isArray(detail)) {
      return detail.map((d) => `${d.loc.slice(1).join(".")}: ${d.msg}`).join("; ");
    }
    if (typeof detail === "string") {
      return detail;
    }
    return `Request failed (${err.response.status}).`;
  }
  return "Cannot reach the server. Is the backend running on port 8000?";
}

function BookManager() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingBook, setEditingBook] = useState(null);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.get("/books");
      setBooks(response.data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  // Returns true when saved, so the form knows whether to clear itself
  const saveBook = async (bookData) => {
    try {
      setError(null);
      if (editingBook) {
        const response = await api.put(`/books/${editingBook.id}`, bookData);
        setBooks(books.map((b) => (b.id === editingBook.id ? response.data : b)));
        setEditingBook(null);
      } else {
        const response = await api.post("/books", bookData);
        setBooks([...books, response.data]);
      }
      return true;
    } catch (err) {
      setError(getErrorMessage(err));
      return false;
    }
  };

  const deleteBook = async (id) => {
    if (!window.confirm("Delete this book?")) return;
    try {
      setError(null);
      await api.delete(`/books/${id}`);
      setBooks(books.filter((b) => b.id !== id));
      if (editingBook && editingBook.id === id) {
        setEditingBook(null);
      }
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  return (
    <div className="container">
      <h1 className="title">Book Manager</h1>

      {error && <div className="error-banner">{error}</div>}

      <BookForm
        editingBook={editingBook}
        onSubmit={saveBook}
        onCancel={() => setEditingBook(null)}
      />

      {loading ? (
        <p className="message">Loading books...</p>
      ) : (
        <BookList books={books} onEdit={setEditingBook} onDelete={deleteBook} />
      )}
    </div>
  );
}

export default BookManager;
