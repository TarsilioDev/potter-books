import { useState } from "react";
import BookList from "./components/BookList/BookList.jsx";
import BookDetails from "./components/BookDetails/BookDetails.jsx";

const API_URL = "https://potterapi-fedeperin.vercel.app/en/books";

function App() {
  // Estados compartilhados entre a lista e os detalhes
  const [books, setBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);

  async function buscarLivros() {
    setLoading(true);
    setError("");
    setSearched(true);
    setSelectedBook(null);

    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error(
          `Não foi possível consultar os livros (erro ${response.status}). Tente novamente.`
        );
      }

      const data = await response.json();

      if (!Array.isArray(data)) {
        throw new Error("A API retornou um formato inesperado.");
      }

      setBooks(data);
    } catch (err) {
      // TypeError = falha de rede (sem internet, API fora do ar, bloqueio de CORS)
      const message =
        err instanceof TypeError
          ? "Falha de conexão. Verifique sua internet e tente novamente."
          : err.message || "Ocorreu um erro inesperado.";
      setError(message);
      setBooks([]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="app">
      <header className="app-header">
        <h1>Catálogo de Livros — Harry Potter</h1>
        <button
          type="button"
          className="search-button"
          onClick={buscarLivros}
          disabled={loading}
        >
          Buscar Livros
        </button>
      </header>

      <div className="feedback" aria-live="polite">
        {loading && <p className="loading">Carregando livros...</p>}
        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}
      </div>

      <div className="layout">
        <section className="panel" aria-label="Lista de livros">
          {!loading && !error && searched && books.length === 0 && (
            <p className="hint">Nenhum livro encontrado.</p>
          )}
          {!searched && (
            <p className="hint">Clique em Buscar Livros para carregar a lista.</p>
          )}
          <BookList
            books={books}
            selectedBook={selectedBook}
            onSelectBook={setSelectedBook}
          />
        </section>

        <section className="panel" aria-label="Detalhes do livro">
          <BookDetails book={selectedBook} />
        </section>
      </div>
    </main>
  );
}

export default App;
