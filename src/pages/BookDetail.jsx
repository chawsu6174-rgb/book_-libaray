import { Link, useParams } from "react-router-dom";

function BookDetail() {
  const { id } = useParams();

  return (
    <div className="detail-box">
      <h2>Book Details</h2>
      <p>
        <strong>Book ID: {id}</strong>
      </p>
      <Link to="/books">Back to Catalog</Link>
    </div>
  );
}

export default BookDetail;
