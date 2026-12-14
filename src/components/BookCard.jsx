import { Link } from "react-router-dom";

function BookCard({ bookId, title, author, genre, availability, url }) {
  const isAvailable = availability.toLowerCase() === "available";
  const targetUrl = url || `/books/${bookId}`;

  return (
    <article className="book-card">
      <div className="book-card-header">
        <span className="genre-badge">{genre}</span>
        <span
          className={`availability-badge ${
            isAvailable ? "available" : "on-loan"
          }`}
        >
          {availability}
        </span>
      </div>
      <h3 className="book-title">{title}</h3>
      <p className="book-author">{author}</p>
      <Link className="view-book-link" to={targetUrl}>
        View book
      </Link>
    </article>
  );
}

export default BookCard;
