import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import {
  deleteProduct,
  getMyProducts
} from '../services/productService';

function SellerProducts() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState('');

  const refreshProducts = async () => {
    try {
      const data = await getMyProducts();
      setProducts(data);
    } catch {
      setError(
        'Could not load your products.'
      );
    }
  };

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await getMyProducts();
        setProducts(data);
      } catch {
        setError(
          'Could not load your products.'
        );
      }
    };

    loadProducts();
  }, []);

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this product?'
    );

    if (!confirmed) {
      return;
    }

    try {
      await deleteProduct(id);
      await refreshProducts();
    } catch {
      setError(
        'Could not delete the product.'
      );
    }
  };

  return (
    <main className="page-container">
      <div className="page-header">
        <p className="page-subtitle">
          SELLER AREA
        </p>

        <h1>My Products</h1>

        <Link
          to="/seller/products/new"
          className="primary-button"
        >
          Add new product
        </Link>
      </div>

      {error && (
        <p className="error-message">
          {error}
        </p>
      )}

      {products.length === 0 ? (
        <p>
          You do not have any products yet.
        </p>
      ) : (
        <section className="seller-products">
          {products.map((product) => (
            <article
              key={product.id}
              className="seller-product-card"
            >
              <div>
                <h3>{product.name}</h3>
                <p>{product.category}</p>

                <p>
                  €
                  {Number(
                    product.price
                  ).toFixed(2)}
                </p>

                <p>
                  Stock: {product.stock}
                </p>
              </div>

              <div className="seller-actions">
                <Link
                  to={`/seller/products/${product.id}/edit`}
                  className="edit-button"
                >
                  Edit
                </Link>

                <button
                  className="danger-button"
                  onClick={() =>
                    handleDelete(
                      product.id
                    )
                  }
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
        </section>
      )}
    </main>
  );
}

export default SellerProducts;