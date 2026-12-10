import {
  useEffect,
  useState
} from 'react';

import ProductCard
  from '../components/ProductCard';

import {
  getFavorites,
  removeFavorite
} from '../services/favoriteService';

function Favorites() {
  const [
    favorites,
    setFavorites
  ] = useState([]);

  const [
    loading,
    setLoading
  ] = useState(true);

  const [
    error,
    setError
  ] = useState('');

  const loadFavorites =
    async () => {
      try {
        setLoading(true);

        const data =
          await getFavorites();

        setFavorites(data);
      } catch {
        setError(
          'Could not load favorites.'
        );
      } finally {
        setLoading(false);
      }
    };

  useEffect(() => {
    loadFavorites();
  }, []);

  const handleRemove =
    async (productId) => {
      try {
        await removeFavorite(
          productId
        );

        setFavorites(
          (current) =>
            current.filter(
              (product) =>
                product.id !==
                productId
            )
        );
      } catch {
        setError(
          'Could not remove favorite.'
        );
      }
    };

  if (loading) {
    return (
      <main className="page-container">
        <p>
          Loading favorites...
        </p>
      </main>
    );
  }

  return (
    <main className="page-container">
      <div className="page-header">
        <p className="page-subtitle">
          WISHLIST
        </p>

        <h1>My Favorites</h1>

        <p>
          Books I want to keep
          for later.
        </p>
      </div>

      {error && (
        <p className="error-message">
          {error}
        </p>
      )}

      {favorites.length === 0 ? (
        <div className="empty-cart">
          <h2>
            No favorite books yet
          </h2>

          <p>
            Add books to your wishlist
            from the catalogue.
          </p>
        </div>
      ) : (
        <section className="favorites-grid">
          {favorites.map(
            (product) => (
              <div
                key={product.id}
                className="favorite-wrapper"
              >
                <ProductCard
                  product={product}
                />

                <button
                  type="button"
                  className="remove-favorite-button"
                  onClick={() =>
                    handleRemove(
                      product.id
                    )
                  }
                >
                  Remove from favorites
                </button>
              </div>
            )
          )}
        </section>
      )}
    </main>
  );
}

export default Favorites;