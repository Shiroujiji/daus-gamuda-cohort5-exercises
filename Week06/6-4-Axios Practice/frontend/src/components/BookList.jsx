function BookList({ books, onEdit, onDelete }) {
  if (books.length === 0) {
    return <p className="message">No books yet. Add your first book above.</p>;
  }

  return (
    <div className="card">
      <h2>Books ({books.length})</h2>
      <table className="book-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>Genre</th>
            <th>Year</th>
            <th>Price</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {books.map((book) => (
            <tr key={book.id}>
              <td>{book.title}</td>
              <td>{book.author}</td>
              <td>
                <span className="badge">{book.genre}</span>
              </td>
              <td>{book.year ?? "-"}</td>
              <td>${book.price.toFixed(2)}</td>
              <td className="row-actions">
                <button className="btn btn-small" onClick={() => onEdit(book)}>
                  Edit
                </button>
                <button className="btn btn-small btn-danger" onClick={() => onDelete(book.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default BookList;
