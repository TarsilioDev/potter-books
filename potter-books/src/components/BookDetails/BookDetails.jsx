import { useState } from "react";
import { getYear } from "../BookItem/BookItem.jsx";
import "./BookDetails.css";

function BookDetails({ book }) {
  // Guarda de qual capa deu erro, para trocar pela alternativa sem quebrar a interface
  const [failedCover, setFailedCover] = useState(null);

  if (!book) {
    return <p className="details-hint">Selecione um livro para visualizar os detalhes.</p>;
  }

  const showCover = book.cover && failedCover !== book.cover;

  return (
    <article className="book-card">
      {showCover ? (
        <img
          className="book-cover"
          src={book.cover}
          alt={`Capa do livro ${book.title}`}
          onError={() => setFailedCover(book.cover)}
        />
      ) : (
        <div className="book-cover book-cover-missing">Capa indisponível</div>
      )}

      <div className="book-info">
        <h2>{book.title}</h2>
        <p>
          <strong>Ano de publicação:</strong> {getYear(book.releaseDate)}
        </p>
        <p>{book.description || "Descrição não informada."}</p>
        <p>
          <strong>Número de páginas:</strong> {book.pages ?? "Não informado"}
        </p>
      </div>
    </article>
  );
}

export default BookDetails;
