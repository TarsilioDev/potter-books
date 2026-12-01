import BookItem from "../BookItem/BookItem.jsx";
import "./BookList.css";

function BookList({ books, selectedBook, onSelectBook }) {
  if (books.length === 0) return null;

  return (
    <ul className="book-list">
      {books.map((book) => (
        <BookItem
          key={book.number ?? book.title}
          book={book}
          isSelected={selectedBook === book}
          onSelectBook={onSelectBook}
        />
      ))}
    </ul>
  );
}

export default BookList;
