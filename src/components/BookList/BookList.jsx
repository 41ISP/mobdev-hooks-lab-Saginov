import BookItem from "../BookItem/BookItem";
import "./BookList.css";

function BookList({ books, onToggleRead, onDelete }) {
  if (books.length === 0) {
    return <p className="book-list__empty">Книг пока нет</p>;
  }

  return (
    <div className="book-list">
      {books.map((book) => (
        <BookItem
          key={book.id}
          book={book}
          onToggleRead={onToggleRead}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default BookList;