import Checkbox from "../Checkbox/Checkbox";
import Button from "../Button/Button";
import "./BookItem.css";

const PALETTE = ["#e57373", "#81c784", "#64b5f6", "#ffb74d", "#ba68c8"];

function BookItem({ book, onToggleRead, onDelete }) {
  const coverColor = PALETTE[book.id % PALETTE.length];

  return (
    <div className="book-item">
      <div
        className="book-item__cover"
        style={{ backgroundColor: coverColor }}
      />
      <div className="book-item__info">
        <h3>{book.title}</h3>
        <p>{book.author}</p>
        <Checkbox
          checked={book.read}
          onChange={() => onToggleRead(book.id)}
          label="Прочитано"
        />
      </div>
      <Button onClick={() => onDelete(book.id)}>Удалить</Button>
    </div>
  );
}

export default BookItem;