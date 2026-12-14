import { Link, useParams } from "react-router-dom";

function BookDetail() {
  const { id } = useParams();

  return (
    <div>
      <h2>Book ID: {id}</h2>
      <Link to="/books">Back to Catalog</Link>
    </div>
  );
}

export default BookDetail;
