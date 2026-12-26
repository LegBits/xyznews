import sampleArticles from './sampleArticles';

export const minimumKeywordLength = 3;
export const isMediastackEnabled = false;

export function searchPath(keyword) {
  const params = new URLSearchParams({ q: keyword });
  return `/search?${params}`;
}

export async function searchNews(keyword) {
  const query = keyword.toLowerCase();
  const matches = sampleArticles.filter((article) =>
    [article.title, article.description, article.category].some((text) =>
      text.toLowerCase().includes(query)
    )
  );
  return { articles: matches.slice(0, 15), total: matches.length };
}
