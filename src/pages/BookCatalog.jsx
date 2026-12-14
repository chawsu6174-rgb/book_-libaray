import { Link, useSearchParams } from "react-router-dom";
import BookCard from "../components/BookCard.jsx";

function BookCatalog() {
  const [searchParams] = useSearchParams();
  const selectedGenre = searchParams.get("genre");

  return (
    <main>
      <div className="catalog-header">
        <h1>Book Catalog</h1>
        <nav className="genre-links" aria-label="Genre filter links">
          <Link
            className={`genre-link ${
              selectedGenre === "fiction" ? "active" : ""
            }`}
            to="/books?genre=fiction"
          >
            Fiction
          </Link>
          <Link
            className={`genre-link ${
              selectedGenre === "science" ? "active" : ""
            }`}
            to="/books?genre=science"
          >
            Science
          </Link>
          {selectedGenre && (
            <Link className="genre-link" to="/books">
              Clear
            </Link>
          )}
        </nav>
      </div>

      {selectedGenre && (
        <p className="selected-genre">Selected genre: {selectedGenre}</p>
      )}

      <section className="book-grid">
        <BookCard
          bookId="BK01"
          title="The Secret Garden"
          author="Frances Hodgson Burnett"
          genre="Fiction"
          availability="Available"
          url="/books/BK01"
        />
        <BookCard
          bookId="BK02"
          title="A Brief History of Time"
          author="Stephen Hawking"
          genre="Science"
          availability="On loan"
          url="/books/BK02"
        />
        <BookCard
          bookId="BK03"
          title="The Time Machine"
          author="H. G. Wells"
          genre="Fiction"
          availability="Available"
          url="/books/BK03"
        />
        <BookCard
          bookId="BK04"
          title="Cosmos"
          author="Carl Sagan"
          genre="Science"
          availability="Available"
          url="/books/BK04"
        />
      </section>
    </main>
  );
}

export default BookCatalog;
