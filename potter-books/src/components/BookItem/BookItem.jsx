import "./BookItem.css";

// Extrai o ano de qualquer formato de data (ex.: "Jun 26, 1997" ou "1997-06-26")
export function getYear(releaseDate) {
  const match = String(releaseDate ?? "").match(/\d{4}/);
  return match ? match[0] : "Ano não informado";
}

// Mostra somente título e ano de publicação
function BookItem({ book, isSelected, onSelectBook }) {
  return (
    <li>
      <button
        type="button"
        className={`book-item${isSelected ? " book-item-selected" : ""}`}
        onClick={() => onSelectBook(book)}
        aria-pressed={isSelected}
      >
        <strong className="book-item-title">{book.title}</strong>
        <span className="book-item-year">{getYear(book.releaseDate)}</span>
      </button>
    </li>
  );
}

export default BookItem;
