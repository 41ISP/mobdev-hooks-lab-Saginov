import { useState } from "react";
import Input from "../Input/Input";
import Button from "../Button/Button";
import "./BookForm.css";

function BookForm({ onAdd }) {
  const [draft, setDraft] = useState("");

  function handleSubmit() {
    const title = draft.trim();
    if (title === "") return;
    onAdd(title);
    setDraft("");
  }

  return (
    <div className="book-form">
      <Input
        value={draft}
        onChange={setDraft}
        placeholder="Название книги..."
        onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
      />
      <Button onClick={handleSubmit}>Добавить на полку</Button>
    </div>
  );
}

export default BookForm;