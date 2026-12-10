import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <main className="page-container not-found">
      <h1>404</h1>
      <h2>Page not found</h2>

      <p>
        The page you are looking for does not exist.
      </p>

      <Link to="/" className="primary-button">
        Return home
      </Link>
    </main>
  );
}

export default NotFound;