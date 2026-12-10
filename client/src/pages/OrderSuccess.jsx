import {
  Link,
  useLocation
} from 'react-router-dom';

function OrderSuccess() {
  const location = useLocation();

  const order =
    location.state?.order;

  return (
    <main className="page-container">
      <section className="order-success">
        <div className="success-icon">
          ✓
        </div>

        <p className="page-subtitle">
          ORDER CONFIRMED
        </p>

        <h1>
          Thank you for your purchase!
        </h1>

        <p>
          Your order has been created
          successfully.
        </p>

        {order && (
          <div className="order-success-details">
            <p>
              <strong>Order number:</strong>{' '}
              #{order.id}
            </p>

            <p>
              <strong>Status:</strong>{' '}
              {order.status}
            </p>

            <p>
              <strong>Total:</strong>{' '}
              €{Number(order.total).toFixed(2)}
            </p>
          </div>
        )}

        <div className="success-actions">
          <Link
            to="/products"
            className="primary-button"
          >
            Continue shopping
          </Link>
        </div>
      </section>
    </main>
  );
}

export default OrderSuccess;