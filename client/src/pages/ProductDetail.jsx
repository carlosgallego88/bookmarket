import {
  useEffect,
  useState
} from 'react';

import {
  Link,
  useParams
} from 'react-router-dom';

import {
  getProductById
} from '../services/productService';

import {
  useCart
} from '../context/CartContext';

import {
  useAuth
} from '../context/AuthContext';

import {
  addFavorite,
  checkFavorite,
  removeFavorite
} from '../services/favoriteService';

import Reviews
  from '../components/Reviews';

function ProductDetail() {
  const { id } =
    useParams();

  const {
    addToCart
  } = useCart();

  const {
    user
  } = useAuth();

  const [
    product,
    setProduct
  ] = useState(null);

  const [
    loading,
    setLoading
  ] = useState(true);

  const [
    error,
    setError
  ] = useState('');

  const [
    message,
    setMessage
  ] = useState('');

  const [
    favorite,
    setFavorite
  ] = useState(false);

  const [
    favoriteLoading,
    setFavoriteLoading
  ] = useState(false);

  useEffect(() => {
    const loadProduct =
      async () => {
        try {
          const data =
            await getProductById(id);

          setProduct(data);
        } catch {
          setError(
            'Could not load the product.'
          );
        } finally {
          setLoading(false);
        }
      };

    loadProduct();
  }, [id]);

  useEffect(() => {
    const loadFavoriteStatus =
      async () => {
        if (
          !user ||
          user.role !== 'buyer'
        ) {
          setFavorite(false);
          return;
        }

        try {
          const data =
            await checkFavorite(id);

          setFavorite(
            data.favorite
          );
        } catch {
          setFavorite(false);
        }
      };

    loadFavoriteStatus();
  }, [id, user]);

  const handleAddToCart =
    () => {
      addToCart(product);

      setMessage(
        'Product added to cart.'
      );
    };

  const handleFavorite =
    async () => {
      try {
        setFavoriteLoading(true);
        setError('');

        if (favorite) {
          await removeFavorite(id);

          setFavorite(false);

          setMessage(
            'Product removed from favorites.'
          );
        } else {
          await addFavorite(id);

          setFavorite(true);

          setMessage(
            'Product added to favorites.'
          );
        }
      } catch (error) {
        setError(
          error.response?.data?.error ||
          'Could not update favorites.'
        );
      } finally {
        setFavoriteLoading(false);
      }
    };

  if (loading) {
    return (
      <main className="page-container">
        <p>
          Loading product...
        </p>
      </main>
    );
  }

  if (
    error &&
    !product
  ) {
    return (
      <main className="page-container">
        <p className="error-message">
          {error}
        </p>

        <Link
          to="/products"
          className="primary-button"
        >
          Back to books
        </Link>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="page-container">
        <p className="error-message">
          Product not found.
        </p>
      </main>
    );
  }

  return (
    <main className="page-container">
      <section className="product-detail">
        <div>
          <img
            src={
              product.image ||
              'https://placehold.co/400x550?text=Book'
            }
            alt={product.name}
            className="detail-image"
          />
        </div>

        <div className="detail-info">
          <p className="product-category">
            {product.category}
          </p>

          <h1>
            {product.name}
          </h1>

          <p className="detail-description">
            {product.description}
          </p>

          <p>
            <strong>
              Seller:
            </strong>{' '}
            {product.seller}
          </p>

          <p>
            <strong>
              Stock:
            </strong>{' '}
            {product.stock}
          </p>

          <p className="detail-price">
            €
            {Number(
              product.price
            ).toFixed(2)}
          </p>

          {message && (
            <p className="success-message">
              {message}
            </p>
          )}

          {error && product && (
            <p className="error-message">
              {error}
            </p>
          )}

          {!user && (
            <p>
              Please{' '}
              <Link
                to="/login"
                className="text-link"
              >
                login
              </Link>{' '}
              to buy or save this
              product.
            </p>
          )}

          {user?.role ===
            'buyer' && (
            <div className="detail-actions">
              <button
                type="button"
                className="primary-button"
                onClick={
                  handleAddToCart
                }
                disabled={
                  product.stock === 0
                }
              >
                {product.stock === 0
                  ? 'Out of stock'
                  : 'Add to cart'}
              </button>

              <button
                type="button"
                className={
                  favorite
                    ? 'favorite-button favorite-active'
                    : 'favorite-button'
                }
                onClick={
                  handleFavorite
                }
                disabled={
                  favoriteLoading
                }
              >
                {favoriteLoading
                  ? 'Saving...'
                  : favorite
                    ? '♥ Remove favorite'
                    : '♡ Add to favorites'}
              </button>
            </div>
          )}

          {user?.role ===
            'seller' && (
            <p className="seller-notice">
              Seller accounts cannot
              buy products.
            </p>
          )}
        </div>
      </section>

      <Reviews
        productId={id}
      />
    </main>
  );
}

export default ProductDetail;