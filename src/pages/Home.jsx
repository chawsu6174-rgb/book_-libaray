import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="container">
      <h1>Welcome to the Book Library</h1>
      <p>Click the link below to view the book catalog.</p>
      <Link to="/books">View Book Catalog</Link>
    </div>
  );
}

export default Home;
