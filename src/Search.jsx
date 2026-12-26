import { useState } from 'react';
import { useNavigate } from 'react-router';
import { minimumKeywordLength, searchPath } from './news';

export default function Search({ initialKeyword = '' }) {
  const [keyword, setKeyword] = useState(initialKeyword);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();
    const trimmedKeyword = keyword.trim();

    if (trimmedKeyword.length < minimumKeywordLength) {
      setError(`Enter at least ${minimumKeywordLength} characters.`);
      return;
    }

    setError('');
    setKeyword(trimmedKeyword);
    navigate(searchPath(trimmedKeyword));
  }

  return (
    <form className="search" role="search" onSubmit={handleSubmit}>
      <label htmlFor="keyword">News keyword</label>
      <div className="search-controls">
        <input
          id="keyword"
          type="search"
          value={keyword}
          onChange={(event) => {
            setKeyword(event.target.value);
            setError('');
          }}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'search-error' : undefined}
        />
        <button type="submit">Search</button>
      </div>
      {error && <p id="search-error" className="error" role="alert">{error}</p>}
    </form>
  );
}
