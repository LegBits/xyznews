# XYZ News

XYZ News is a beginner React project originally built for a university web design course. Search English-language news by keyword, see up to 15 matches, and open an article summary.

## Fork and run

1. [Fork XYZ News](https://github.com/LegBits/xyznews/fork) into your GitHub account. Keep the repository name `xyznews` to use the commands below.
2. Install Git and Node.js 22.12+ or Node.js 24 LTS.
3. Replace `YOUR-GITHUB-USERNAME` with your GitHub username, then run these commands in your terminal.

```sh
git clone https://github.com/YOUR-GITHUB-USERNAME/xyznews.git
cd xyznews
npm ci
npm start
```

Open the address Vite prints in the terminal. Search for **campus**, **sports**, or **technology** to try the included fictional articles. Search for **astronomy** to see the empty state. The sample mode works without an account or an internet connection after installation.

## Use Mediastack locally

1. Get an API key from [Mediastack](https://mediastack.com/).
2. Copy `.env.example` to `.env.local` and set `MEDIASTACK_API_KEY` to your key.
3. Restart `npm start` and search for a topic.

The development server adds the key and forwards the request to Mediastack over HTTPS. Git ignores `.env.local`. The browser receives the articles and total count from one request. [Vite proxy documentation](https://vite.dev/config/server-options.html#server-proxy)

## Read and adapt the code

| File | What to look for |
| --- | --- |
| `src/App.jsx` | Routes for the home, search, and article pages |
| `src/Search.jsx` | Form state, submit handling, and keyword validation |
| `src/SearchResults.jsx` | Loading, error, empty, and success states |
| `src/ArticleDetails.jsx` | How a link passes a selected article to another page |
| `src/news.js` | Filtering sample articles and fetching Mediastack results |
| `src/sampleArticles.js` | Fictional articles you can edit or expand |
| `src/index.css` | Shared styles and responsive layout |

Try adding a sample article, then search for a word in its title or description. After that, try adding a category filter to the results page.

## Test and build

```sh
npm test
npm run build
npm run preview
```

The static build in `dist/` uses sample articles so it can be shared without an API key. Configure your static host to serve `index.html` for client-side routes. Article summaries are passed through navigation state, so share the search URL to let someone find the same article. Public deployments that use Mediastack need a server endpoint to keep the key private.
