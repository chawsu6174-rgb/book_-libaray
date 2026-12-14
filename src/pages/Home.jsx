import { Link } from "react-router-dom";

function Home() {
  return (
    <main className="page-container home-page">
      <section className="welcome-card">
        <p className="eyebrow">CSX4107 • Book Library</p>
        <h1>Welcome to the Book Library</h1>
        <p className="welcome-text">
          Explore our curated collection of fiction and science books, check
          availability, and inspect individual book details.
        </p>
        <Link className="primary-link" to="/books">
          Browse Book Catalog
        </Link>
      </section>
    </main>
  );
}

export default Home;
