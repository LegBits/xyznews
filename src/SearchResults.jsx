import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router';
import Search from './Search';
import { minimumKeywordLength, searchNews, isMediastackEnabled } from './news';

export default function SearchResults() {
  const [params] = useSearchParams();
  const { keywords } = useParams();
  const keyword = (params.get('q') ?? keywords ?? '').trim();

  return (
    <main className="page">
      <Link to="/">XYZ News</Link>
      <h1>Search results</h1>
      <Search key={keyword} initialKeyword={keyword} />
      {!isMediastackEnabled && <p className="muted">Searching sample articles.</p>}
      {keyword.length >= minimumKeywordLength
        ? <Results key={keyword} keyword={keyword} />
        : <p>Enter a keyword to see results.</p>}
    </main>
  );
}

function Results({ keyword }) {
  const [result, setResult] = useState(null);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    searchNews(keyword, controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) setResult(data);
      })
      .catch(() => {
        if (!controller.signal.aborted) setError(true);
      });

    return () => controller.abort();
  }, [keyword, attempt]);

  function retrySearch() {
    setError(false);
    setAttempt(attempt + 1);
  }

  if (error) {
    return (
      <div>
        <p role="alert" className="error">Couldn’t load news. Check your Mediastack key and connection.</p>
        <button type="button" onClick={retrySearch}>
          Try again
        </button>
      </div>
    );
  }

  if (!result) return <p role="status">Searching…</p>;

  const { articles, total } = result;

  return (
    <section aria-label="Matching articles">
      <p role="status">
        {articles.length === 0
          ? `No articles found for “${keyword}”.`
          : `Showing ${articles.length} of ${total} results for “${keyword}”.`}
      </p>
      {articles.length > 0 && (
        <ul className="results">
          {articles.map((article, index) => (
            <li className="result" key={`${article.url ?? article.title}-${index}`}>
              {article.image && <img className="thumbnail" src={article.image} alt="" loading="lazy" />}
              <div>
                <p className="muted">{[article.source, article.category].filter(Boolean).join(' · ')}</p>
                <h2><Link to="/article" state={{ article, keyword }}>{article.title}</Link></h2>
                {article.description && <p>{article.description}</p>}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
