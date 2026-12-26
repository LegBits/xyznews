import { Link, Route, Routes } from 'react-router';
import ArticleDetails from './ArticleDetails';
import Home from './Home';
import SearchResults from './SearchResults';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/search/:keywords?" element={<SearchResults />} />
      <Route path="/article" element={<ArticleDetails />} />
      <Route path="*" element={
        <main className="page">
          <h1>Page not found</h1>
          <Link to="/">Back to XYZ News</Link>
        </main>
      } />
    </Routes>
  );
}
