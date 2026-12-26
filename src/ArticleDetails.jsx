import { Link, useLocation } from 'react-router';
import { searchPath } from './news';

export default function ArticleDetails() {
  const { state } = useLocation();
  const { article, keyword } = state ?? {};

  return (
    <main className="page">
      <Link to={keyword ? searchPath(keyword) : '/'}>
        {keyword ? 'Back to results' : 'Back to XYZ News'}
      </Link>
      {article ? (
        <article>
          <h1>{article.title}</h1>
          <p className="muted">{[article.author, article.source].filter(Boolean).join(' · ')}</p>
          <p>{article.description || 'No description available.'}</p>
          {/^https?:\/\//i.test(article.url ?? '') && <a href={article.url}>Read the original article</a>}
        </article>
      ) : (
        <h1>Choose an article from the search results</h1>
      )}
    </main>
  );
}
