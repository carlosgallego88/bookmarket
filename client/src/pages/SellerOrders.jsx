import {
  useEffect,
  useState
} from 'react';

import {
  getSellerOrders,
  updateOrderStatus
} from '../services/orderService';

function SellerOrders() {
  const [
    orders,
    setOrders
  ] = useState([]);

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
    updatingOrder,
    setUpdatingOrder
  ] = useState(null);

  const loadOrders =
    async () => {
      try {
        const data =
          await getSellerOrders();

        setOrders(data);
      } catch {
        setError(
          'Could not load received orders.'
        );
      } finally {
        setLoading(false);
      }
    };

  useEffect(() => {
    loadOrders();
  }, []);

  const handleStatusChange =
    async (
      orderId,
      newStatus
    ) => {
      try {
        setError('');
        setMessage('');
        setUpdatingOrder(
          orderId
        );

        await updateOrderStatus(
          orderId,
          newStatus
        );

        setOrders(
          (currentOrders) =>
            currentOrders.map(
              (order) =>
                order.id === orderId
                  ? {
                      ...order,
                      status:
                        newStatus
                    }
                  : order
            )
        );

        setMessage(
          `Order #${orderId} status updated successfully.`
        );
      } catch (error) {
        setError(
          error.response?.data?.error ||
          'Could not update order status.'
        );
      } finally {
        setUpdatingOrder(null);
      }
    };

  if (loading) {
    return (
      <main className="page-container">
        <p>
          Loading orders...
        </p>
      </main>
    );
  }

  return (
    <main className="page-container">
      <div className="page-header">
        <p className="page-subtitle">
          SELLER AREA
        </p>

        <h1>
          Received Orders
        </h1>

        <p>
          These orders contain
          products sold by me.
        </p>
      </div>

      {message && (
        <p className="success-message">
          {message}
        </p>
      )}

      {error && (
        <p className="error-message">
          {error}
        </p>
      )}

      {orders.length === 0 ? (
        <div className="empty-cart">
          <h2>
            No received orders
          </h2>

          <p>
            Orders containing your
            products will appear here.
          </p>
        </div>
      ) : (
        <section className="orders-list">
          {orders.map(
            (order) => (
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
                    className={
                      `status-badge status-${order.status}`
                    }
                  >
                    {order.status}
                  </span>
                </div>

                <div className="buyer-details">
                  <p>
                    <strong>
                      Buyer:
                    </strong>{' '}
                    {order.buyer_name}
                  </p>

                  <p>
                    <strong>
                      Email:
                    </strong>{' '}
                    {order.buyer_email}
                  </p>

                  <p>
                    <strong>
                      Delivery address:
                    </strong>{' '}
                    {order.address}
                  </p>
                </div>

                <div className="seller-status-control">
                  <label
                    htmlFor={
                      `status-${order.id}`
                    }
                  >
                    <strong>
                      Order status
                    </strong>
                  </label>

                  <select
                    id={
                      `status-${order.id}`
                    }
                    value={
                      order.status
                    }
                    disabled={
                      updatingOrder ===
                      order.id
                    }
                    onChange={
                      (event) =>
                        handleStatusChange(
                          order.id,
                          event.target.value
                        )
                    }
                  >
                    <option value="pending">
                      Pending
                    </option>

                    <option value="shipped">
                      Shipped
                    </option>

                    <option value="delivered">
                      Delivered
                    </option>
                  </select>

                  {updatingOrder ===
                    order.id && (
                    <span className="status-saving">
                      Saving...
                    </span>
                  )}
                </div>

                <div className="order-items">
                  {order.items.map(
                    (item) => (
                      <div
                        key={
                          item.product_id
                        }
                        className="order-item"
                      >
                        <img
                          src={
                            item.image ||
                            'https://placehold.co/80x110?text=Book'
                          }
                          alt={
                            item.name
                          }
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
                  <span>
                    Total for my products
                  </span>

                  <strong>
                    €
                    {Number(
                      order.seller_total
                    ).toFixed(2)}
                  </strong>
                </div>
              </article>
            )
          )}
        </section>
      )}
    </main>
  );
}

export default SellerOrders;