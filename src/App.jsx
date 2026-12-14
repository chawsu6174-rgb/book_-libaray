import { HashRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home.jsx";
import BooksLayout from "./pages/BooksLayout.jsx";
import BookCatalog from "./pages/BookCatalog.jsx";
import BookDetail from "./pages/BookDetail.jsx";

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/books" element={<BooksLayout />}>
          <Route index element={<BookCatalog />} />
          <Route path=":id" element={<BookDetail />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}

export default App;
