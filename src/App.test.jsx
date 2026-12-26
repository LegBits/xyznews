import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { afterEach, expect, test } from 'vitest';
import App from './App';

afterEach(cleanup);

function openPage(path = '/') {
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>
  );
}

function searchFor(keyword) {
  fireEvent.change(screen.getByRole('searchbox', { name: 'News keyword' }), {
    target: { value: keyword },
  });
  fireEvent.submit(screen.getByRole('search'));
}

test('searches sample articles and opens a result', async () => {
  openPage();
  searchFor('  CAMPUS  ');

  const article = await screen.findByRole('link', { name: 'Students open a repair café on campus' });
  expect(screen.getByRole('status').textContent).toMatch(/Showing 2 of 2 results/);

  fireEvent.click(article);
  expect(screen.getByRole('heading', { name: article.textContent })).toBeTruthy();
  expect(screen.getByText(/Volunteers teach visitors/)).toBeTruthy();

  fireEvent.click(screen.getByRole('link', { name: 'Back to results' }));
  expect(await screen.findByRole('link', { name: article.textContent })).toBeTruthy();
});

test('validates whitespace and handles searches with no matches', async () => {
  openPage();
  searchFor('   ');
  expect(screen.getByRole('alert').textContent).toMatch(/at least 3 characters/);

  searchFor('arts & crafts');
  expect(await screen.findByText('No articles found for “arts & crafts”.')).toBeTruthy();
});

test('handles opening the article route without a selected article', () => {
  openPage('/article');
  expect(screen.getByRole('link', { name: 'Back to XYZ News' })).toBeTruthy();
});
