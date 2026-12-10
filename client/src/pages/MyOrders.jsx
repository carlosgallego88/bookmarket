import {
  useEffect,
  useState
} from 'react';

import {
  getMyOrders
} from '../services/orderService';

function MyOrders() {
  const [orders, setOrders] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState('');

  useEffect(() => {
    const loadOrders = async () => {
      try {
        const data =
          await getMyOrders();

        setOrders(data);
      } catch {
        setError(
          'Could not load your orders.'
        );
      } finally {
        setLoading(false);
      }
    };

    loadOrders();
  }, []);

  if (loading) {
    return (
      <main className="page-container">
        <p>Loading orders...</p>
      </main>
    );
  }

  return (
    <main className="page-container">
      <div className="page-header">
        <p className="page-subtitle">
          MY ACCOUNT
        </p>

        <h1>My Orders</h1>

        <p>
          Review your previous purchases
          and their current status.
        </p>
      </div>

      {error && (
        <p className="error-message">
          {error}
        </p>
      )}

      {orders.length === 0 ? (
        <div className="empty-cart">
          <h2>No orders yet</h2>

          <p>
            Your completed purchases will
            appear here.
          </p>
        </div>
      ) : (
        <section className="orders-list">
          {orders.map((order) => (
            <article
              key={order.id}
              className="order-card"
            >
              <div className="order-header">
                <div>
                  <h2>
                    Order #{order.id}
                  </h2>

                  <p>
                    {new Date(
                      order.created_at
                    ).toLocaleString()}
                  </p>
                </div>

                <span
                  className={`status-badge status-${order.status}`}
                >
                  {order.status}
                </span>
              </div>

              <p>
                <strong>
                  Delivery address:
                </strong>{' '}
                {order.address}
              </p>

              <div className="order-items">
                {order.items.map(
                  (item) => (
                    <div
                      key={item.id}
                      className="order-item"
                    >
                      <img
                        src={
                          item.image ||
                          'https://placehold.co/80x110?text=Book'
                        }
                        alt={item.name}
                      />

                      <div>
                        <strong>
                          {item.name}
                        </strong>

                        <p>
                          Quantity:{' '}
                          {item.quantity}
                        </p>

                        <p>
                          €
                          {Number(
                            item.price
                          ).toFixed(2)}
                          {' '}each
                        </p>
                      </div>
                    </div>
                  )
                )}
              </div>

              <div className="order-total">
                <span>Total</span>

                <strong>
                  €
                  {Number(
                    order.total
                  ).toFixed(2)}
                </strong>
              </div>
            </article>
          ))}
        </section>
      )}
    </main>
  );
}

export default MyOrders;