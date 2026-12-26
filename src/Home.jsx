import logo from './img/logo.png';
import Search from './Search';
import { isMediastackEnabled } from './news';

export default function Home() {
  return (
    <main className="page home">
      <h1><img className="logo" src={logo} alt="XYZ News" /></h1>
      <Search />
      {!isMediastackEnabled && (
        <p className="muted">Sample articles are loaded. Try “campus”, “sports”, or “technology”.</p>
      )}
    </main>
  );
}
