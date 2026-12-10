import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import ProductForm from '../components/ProductForm';
import { createProduct } from '../services/productService';

function CreateProduct() {
  const navigate = useNavigate();

  const [error, setError] = useState('');

  const handleCreate = async (productData) => {
    try {
      await createProduct(productData);
      navigate('/seller/products');
    } catch (error) {
      setError(
        error.response?.data?.error ||
        'Could not create product.'
      );
    }
  };

  return (
    <main className="page-container">
      <section className="auth-card product-form-card">
        <p className="page-subtitle">
          SELLER AREA
        </p>

        <h1>Create product</h1>

        {error && (
          <p className="error-message">
            {error}
          </p>
        )}

        <ProductForm
          onSubmit={handleCreate}
          submitText="Create product"
        />
      </section>
    </main>
  );
}

export default CreateProduct;