import { Link, useSearchParams } from "react-router-dom";
import BookCard from "../components/BookCard.jsx";

function BookCatalog() {
  const [searchParams] = useSearchParams();
  const genre = searchParams.get("genre");

  return (
    <div>
      <h1>Book Catalog</h1>

      <div className="genre-links">
        <span>Filter by genre: </span>
        <Link to="/books?genre=fiction">Fiction</Link>
        <Link to="/books?genre=science">Science</Link>
      </div>

      {genre && (
        <p className="selected-genre">Selected genre: {genre}</p>
      )}

      <div className="book-list">
        <BookCard
          title="The Secret Garden"
          author="Frances Hodgson Burnett"
          genre="Fiction"
          availability="Available"
          url="/books/BK01"
        />
        <BookCard
          title="A Brief History of Time"
          author="Stephen Hawking"
          genre="Science"
          availability="On loan"
          url="/books/BK02"
        />
        <BookCard
          title="The Time Machine"
          author="H. G. Wells"
          genre="Fiction"
          availability="Available"
          url="/books/BK03"
        />
        <BookCard
          title="Cosmos"
          author="Carl Sagan"
          genre="Science"
          availability="Available"
          url="/books/BK04"
        />
      </div>
    </div>
  );
}

export default BookCatalog;
