import { Link } from 'react-router-dom';

function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <p className="hero-subtitle">
            SECOND-HAND BOOK MARKETPLACE
          </p>

          <h1>Give great books a second life.</h1>

          <p>
            Discover second-hand books at affordable prices,
            buy from other readers and find your next favourite book.
          </p>

          <Link to="/products" className="primary-button">
            Explore books
          </Link>
        </div>
      </section>

      <section className="home-section">
        <h2>Why BookMarket?</h2>

        <div className="features">
          <article>
            <h3>Affordable books</h3>
            <p>
              Find quality second-hand books at lower prices.
            </p>
          </article>

          <article>
            <h3>Simple marketplace</h3>
            <p>
              Buyers and sellers can easily manage their activity.
            </p>
          </article>

          <article>
            <h3>Give books a new life</h3>
            <p>
              Reuse books and help reduce unnecessary waste.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}

export default Home;