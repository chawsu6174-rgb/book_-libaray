import { Link, useSearchParams } from "react-router-dom";
import BookCard from "../components/BookCard.jsx";

function BookCatalog() {
  const [searchParams] = useSearchParams();
  const genre = searchParams.get("genre");

  return (
    <div>
      <h1>Book Catalog</h1>

      <div className="genre-links">
        <Link to="/books?genre=fiction">Fiction</Link>
        <Link to="/books?genre=science">Science</Link>
      </div>

      {genre && (
        <p className="selected-genre">Selected genre: {genre}</p>
      )}

      <table className="book-table">
        <thead>
          <tr>
            <th>Book ID</th>
            <th>Title</th>
            <th>Author</th>
            <th>Genre</th>
            <th>Availability</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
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
        </tbody>
      </table>
    </div>
  );
}

export default BookCatalog;
