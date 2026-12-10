import { useState } from 'react';
import {
  Link,
  useNavigate
} from 'react-router-dom';

import { useCart } from '../context/CartContext';

import {
  createOrder
} from '../services/orderService';

function Checkout() {
  const navigate = useNavigate();

  const {
    cart,
    totalPrice,
    clearCart
  } = useCart();

  const [address, setAddress] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError('');

    if (!address.trim()) {
      setError(
        'Please enter a delivery address.'
      );

      return;
    }

    if (cart.length === 0) {
      setError(
        'Your cart is empty.'
      );

      return;
    }

    const orderData = {
      address: address.trim(),

      items: cart.map((item) => ({
        product_id: item.id,
        quantity: item.quantity
      }))
    };

    try {
      setLoading(true);

      const response = await createOrder(
        orderData
      );

      clearCart();

      navigate(
        '/order-success',
        {
          state: {
            order: response.order
          }
        }
      );
    } catch (error) {
      setError(
        error.response?.data?.error ||
        'Could not complete the order.'
      );
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <main className="page-container">
        <div className="empty-cart">
          <h1>Your cart is empty</h1>

          <p>
            Add some books before continuing
            to checkout.
          </p>

          <Link
            to="/products"
            className="primary-button"
          >
            Explore books
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="page-container">
      <div className="page-header">
        <p className="page-subtitle">
          CHECKOUT
        </p>

        <h1>Complete your order</h1>

        <p>
          Review your books and enter
          the delivery address.
        </p>
      </div>

      <section className="checkout-layout">
        <div className="checkout-form">
          <h2>Delivery details</h2>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="address">
                Delivery address
              </label>

              <textarea
                id="address"
                value={address}
                onChange={(event) =>
                  setAddress(
                    event.target.value
                  )
                }
                rows="5"
                placeholder="Street, number, city and postal code"
                required
              />
            </div>

            {error && (
              <p className="error-message">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="primary-button form-button"
              disabled={loading}
            >
              {loading
                ? 'Processing order...'
                : 'Place order'}
            </button>
          </form>
        </div>

        <aside className="cart-summary">
          <h2>Order summary</h2>

          <div className="checkout-products">
            {cart.map((item) => (
              <div
                key={item.id}
                className="checkout-product"
              >
                <div>
                  <strong>
                    {item.name}
                  </strong>

                  <p>
                    Quantity: {item.quantity}
                  </p>
                </div>

                <span>
                  €
                  {(
                    Number(item.price) *
                    item.quantity
                  ).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <div className="summary-row">
            <span>Total</span>

            <strong>
              €{totalPrice.toFixed(2)}
            </strong>
          </div>

          <p className="checkout-note">
            The final price and stock are
            verified by the server before
            the order is created.
          </p>
        </aside>
      </section>
    </main>
  );
}

export default Checkout;