import sampleArticles from './sampleArticles';

export const minimumKeywordLength = 3;
export const isMediastackEnabled = __USE_MEDIASTACK__;

export function searchPath(keyword) {
  const params = new URLSearchParams({ q: keyword });
  return `/search?${params}`;
}

export async function searchNews(keyword, signal) {
  if (!isMediastackEnabled) {
    const query = keyword.toLowerCase();
    const matches = sampleArticles.filter((article) =>
      [article.title, article.description, article.category].some((text) =>
        text.toLowerCase().includes(query)
      )
    );
    return { articles: matches.slice(0, 15), total: matches.length };
  }

  const params = new URLSearchParams({ keywords: keyword });
  const response = await fetch(`/api/news?${params}`, { signal });
  if (!response.ok) {
    throw new Error('Mediastack request failed.');
  }

  const result = await response.json();
  if (result.error || !Array.isArray(result.data)) {
    throw new Error('Mediastack returned an invalid response.');
  }

  return {
    articles: result.data,
    total: result.pagination?.total ?? result.data.length,
  };
}
