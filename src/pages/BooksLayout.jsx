import { Link, Outlet } from "react-router-dom";

function BooksLayout() {
  return (
    <div className="container">
      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/books">All Books</Link>
      </nav>
      <Outlet />
    </div>
  );
}

export default BooksLayout;
