import BookForm from "../BookForm/BookForm";
import FilterChip from "../FilterChip/FilterChip";
import BookList from "../BookList/BookList";
import "./ShelfScreen.css";

function ShelfScreen({
  books,
  showOnlyUnread,
  onAdd,
  onToggleRead,
  onDelete,
  onToggleFilter,
}) {
  const filteredBooks = showOnlyUnread
    ? books.filter((book) => !book.read)
    : books;

  return (
    <div className="shelf-screen">
      <h1>Моя полка</h1>
      <BookForm onAdd={onAdd} />
      <FilterChip
        active={showOnlyUnread}
        onClick={onToggleFilter}
        label="Только непрочитанные"
      />
      <BookList
        books={filteredBooks}
        onToggleRead={onToggleRead}
        onDelete={onDelete}
      />
    </div>
  );
}

export default ShelfScreen;