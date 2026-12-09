import { useEffect, useState } from "react";

const GENRES = ["Fiction", "Non-Fiction", "Sci-Fi", "Fantasy", "Mystery", "Biography", "Other"];

const EMPTY_FORM = { title: "", author: "", genre: GENRES[0], price: "", year: "" };

function BookForm({ editingBook, onSubmit, onCancel }) {
  const [form, setForm] = useState(EMPTY_FORM);

  // Fill the form when a book is picked for editing, clear it otherwise
  useEffect(() => {
    if (editingBook) {
      setForm({
        title: editingBook.title,
        author: editingBook.author,
        genre: editingBook.genre,
        price: String(editingBook.price),
        year: editingBook.year == null ? "" : String(editingBook.year),
      });
    } else {
      setForm(EMPTY_FORM);
    }
  }, [editingBook]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const saved = await onSubmit({
      title: form.title.trim(),
      author: form.author.trim(),
      genre: form.genre,
      price: form.price === "" ? 0 : parseFloat(form.price),
      year: form.year === "" ? null : parseInt(form.year, 10),
    });
    if (saved) {
      setForm(EMPTY_FORM);
    }
  };

  return (
    <form className="card book-form" onSubmit={handleSubmit}>
      <h2>{editingBook ? "Edit Book" : "Add Book"}</h2>

      <div className="form-grid">
        <input
          name="title"
          placeholder="Title"
          value={form.title}
          onChange={handleChange}
          required
        />
        <input
          name="author"
          placeholder="Author"
          value={form.author}
          onChange={handleChange}
          required
        />
        <select name="genre" value={form.genre} onChange={handleChange}>
          {GENRES.map((genre) => (
            <option key={genre} value={genre}>
              {genre}
            </option>
          ))}
        </select>
        <input
          name="price"
          type="number"
          min="0"
          step="0.01"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
        />
        <input
          name="year"
          type="number"
          min="0"
          max="2100"
          placeholder="Year"
          value={form.year}
          onChange={handleChange}
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {editingBook ? "Save changes" : "Add book"}
        </button>
        {editingBook && (
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default BookForm;
