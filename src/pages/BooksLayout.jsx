import { Link, Outlet } from "react-router-dom";

function BooksLayout() {
  return (
    <div className="page-container">
      <header className="top-bar">
        <Link className="brand-link" to="/">
          Book Library
        </Link>
        <nav className="top-nav">
          <Link className="nav-link" to="/">
            Home
          </Link>
          <Link className="nav-link" to="/books">
            Catalog
          </Link>
        </nav>
      </header>
      <Outlet />
    </div>
  );
}

export default BooksLayout;
