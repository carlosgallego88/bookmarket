import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function Cart() {
  const {
    cart,
    updateQuantity,
    removeFromCart,
    totalPrice
  } = useCart();

  if (cart.length === 0) {
    return (
      <main className="page-container">
        <div className="page-header">
          <p className="page-subtitle">
            SHOPPING CART
          </p>

          <h1>Your cart</h1>
        </div>

        <div className="empty-cart">
          <h2>Your cart is empty</h2>

          <p>
            Explore the catalogue and find
            your next book.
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
          SHOPPING CART
        </p>

        <h1>Your cart</h1>
      </div>

      <section className="cart-layout">
        <div className="cart-items">
          {cart.map((item) => (
            <article
              key={item.id}
              className="cart-item"
            >
              <img
                src={
                  item.image ||
                  'https://placehold.co/120x160?text=Book'
                }
                alt={item.name}
              />

              <div className="cart-item-info">
                <h3>{item.name}</h3>

                <p>
                  €{Number(item.price).toFixed(2)}
                </p>

                <div className="quantity-control">
                  <label
                    htmlFor={`quantity-${item.id}`}
                  >
                    Quantity
                  </label>

                  <select
                    id={`quantity-${item.id}`}
                    value={item.quantity}
                    onChange={(event) =>
                      updateQuantity(
                        item.id,
                        Number(event.target.value)
                      )
                    }
                  >
                    {Array.from(
                      {
                        length: item.stock
                      },
                      (_, index) => index + 1
                    ).map((quantity) => (
                      <option
                        key={quantity}
                        value={quantity}
                      >
                        {quantity}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  className="remove-button"
                  onClick={() =>
                    removeFromCart(item.id)
                  }
                >
                  Remove
                </button>
              </div>

              <strong className="cart-line-total">
                €
                {(
                  Number(item.price) *
                  item.quantity
                ).toFixed(2)}
              </strong>
            </article>
          ))}
        </div>

        <aside className="cart-summary">
          <h2>Order summary</h2>

          <div className="summary-row">
            <span>Total</span>

            <strong>
              €{totalPrice.toFixed(2)}
            </strong>
          </div>

          <Link
            to="/checkout"
            className="primary-button checkout-button"
          >
            Continue to checkout
          </Link>
        </aside>
      </section>
    </main>
  );
}

export default Cart;