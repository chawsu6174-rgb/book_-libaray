import { Link } from "react-router-dom";

function BookCard({ bookId, title, author, genre, availability, url }) {
  return (
    <tr className="book-card">
      <td>{bookId}</td>
      <td>{title}</td>
      <td>{author}</td>
      <td>{genre}</td>
      <td>{availability}</td>
      <td>
        <Link to={url}>View book</Link>
      </td>
    </tr>
  );
}

export default BookCard;
