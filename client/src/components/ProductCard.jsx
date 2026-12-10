import { Link } from 'react-router-dom';

function ProductCard({ product }) {
  return (
    <article className="product-card">
      <img
        src={product.image || 'https://placehold.co/300x400?text=Book'}
        alt={product.name}
        className="product-image"
      />

      <div className="product-info">
        <p className="product-category">
          {product.category}
        </p>

        <h3>{product.name}</h3>

        <p className="product-description">
          {product.description}
        </p>

        <p className="product-seller">
          Seller: {product.seller}
        </p>

        <div className="product-bottom">
          <strong>€{Number(product.price).toFixed(2)}</strong>

          <Link
            to={`/products/${product.id}`}
            className="details-button"
          >
            View details
          </Link>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;