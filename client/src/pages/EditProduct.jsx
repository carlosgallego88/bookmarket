import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import ProductForm from '../components/ProductForm';

import {
  getProductById,
  updateProduct
} from '../services/productService';

function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const data = await getProductById(id);
        setProduct(data);
      } catch {
        setError('Could not load product.');
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [id]);

  const handleUpdate = async (productData) => {
    try {
      await updateProduct(id, productData);
      navigate('/seller/products');
    } catch (error) {
      setError(
        error.response?.data?.error ||
        'Could not update product.'
      );
    }
  };

  if (loading) {
    return (
      <main className="page-container">
        <p>Loading product...</p>
      </main>
    );
  }

  return (
    <main className="page-container">
      <section className="auth-card product-form-card">
        <p className="page-subtitle">
          SELLER AREA
        </p>

        <h1>Edit product</h1>

        {error && (
          <p className="error-message">
            {error}
          </p>
        )}

        {product && (
          <ProductForm
            initialData={product}
            onSubmit={handleUpdate}
            submitText="Save changes"
          />
        )}
      </section>
    </main>
  );
}

export default EditProduct;