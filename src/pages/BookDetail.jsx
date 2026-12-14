import { Link, useParams } from "react-router-dom";

function BookDetail() {
  const { id } = useParams();

  return (
    <main className="detail-card">
      <h1>Book Details</h1>
      <p className="book-id-text">Book ID: {id}</p>
      <Link className="back-link" to="/books">
        Back to Catalog
      </Link>
    </main>
  );
}

export default BookDetail;
