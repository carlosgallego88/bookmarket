import {
  useEffect,
  useState
} from 'react';

import ProductCard from '../components/ProductCard';

import {
  getProducts
} from '../services/productService';

import {
  getCategories
} from '../services/categoryService';

function Products() {
  const [products, setProducts] =
    useState([]);

  const [categories, setCategories] =
    useState([]);

  const [search, setSearch] =
    useState('');

  const [category, setCategory] =
    useState('');

  const [sort, setSort] =
    useState('newest');

  const [page, setPage] =
    useState(1);

  const [pagination, setPagination] =
    useState({
      page: 1,
      total: 0,
      totalPages: 1
    });

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState('');

  useEffect(() => {
    const loadCategories =
      async () => {
        try {
          const data =
            await getCategories();

          setCategories(data);
        } catch {
          setError(
            'Could not load categories.'
          );
        }
      };

    loadCategories();
  }, []);

  useEffect(() => {
    const loadProducts =
      async () => {
        try {
          setLoading(true);
          setError('');

          const data =
            await getProducts({
              search,
              category,
              sort,
              page,
              limit: 6
            });

          setProducts(
            data.products
          );

          setPagination(
            data.pagination
          );
        } catch {
          setError(
            'Could not load the products.'
          );
        } finally {
          setLoading(false);
        }
      };

    loadProducts();
  }, [
    search,
    category,
    sort,
    page
  ]);

  const handleSearchChange = (
    event
  ) => {
    setSearch(
      event.target.value
    );

    setPage(1);
  };

  const handleCategoryChange = (
    event
  ) => {
    setCategory(
      event.target.value
    );

    setPage(1);
  };

  const handleSortChange = (
    event
  ) => {
    setSort(
      event.target.value
    );

    setPage(1);
  };

  const clearFilters = () => {
    setSearch('');
    setCategory('');
    setSort('newest');
    setPage(1);
  };

  return (
    <main className="page-container">
      <div className="page-header">
        <p className="page-subtitle">
          CATALOGUE
        </p>

        <h1>Available books</h1>

        <p>
          Search and discover
          second-hand books available
          on BookMarket.
        </p>
      </div>

      <section className="catalogue-filters">
        <div className="filter-field search-field">
          <label htmlFor="search">
            Search
          </label>

          <input
            id="search"
            type="search"
            placeholder="Search by title or description..."
            value={search}
            onChange={
              handleSearchChange
            }
          />
        </div>

        <div className="filter-field">
          <label htmlFor="category">
            Category
          </label>

          <select
            id="category"
            value={category}
            onChange={
              handleCategoryChange
            }
          >
            <option value="">
              All categories
            </option>

            {categories.map(
              (item) => (
                <option
                  key={item.id}
                  value={item.id}
                >
                  {item.name}
                </option>
              )
            )}
          </select>
        </div>

        <div className="filter-field">
          <label htmlFor="sort">
            Order by
          </label>

          <select
            id="sort"
            value={sort}
            onChange={
              handleSortChange
            }
          >
            <option value="newest">
              Newest first
            </option>

            <option value="oldest">
              Oldest first
            </option>

            <option value="price_asc">
              Price: low to high
            </option>

            <option value="price_desc">
              Price: high to low
            </option>
          </select>
        </div>

        <button
          type="button"
          className="clear-filters-button"
          onClick={clearFilters}
        >
          Clear filters
        </button>
      </section>

      <div className="catalogue-results">
        <p>
          {pagination.total}{' '}
          {pagination.total === 1
            ? 'book'
            : 'books'}{' '}
          found
        </p>
      </div>

      {loading ? (
        <div className="catalogue-state">
          <p>
            Loading products...
          </p>
        </div>
      ) : error ? (
        <div className="catalogue-state">
          <p className="error-message">
            {error}
          </p>
        </div>
      ) : products.length === 0 ? (
        <div className="empty-cart">
          <h2>
            No books found
          </h2>

          <p>
            Try changing your search
            or filters.
          </p>

          <button
            type="button"
            onClick={clearFilters}
            className="primary-button"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <>
          <section className="product-grid">
            {products.map(
              (product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              )
            )}
          </section>

          {pagination.totalPages > 1 && (
            <nav
              className="pagination"
              aria-label="Product pages"
            >
              <button
                type="button"
                disabled={page === 1}
                onClick={() =>
                  setPage(
                    (current) =>
                      current - 1
                  )
                }
              >
                Previous
              </button>

              {Array.from(
                {
                  length:
                    pagination.totalPages
                },
                (_, index) =>
                  index + 1
              ).map(
                (pageNumber) => (
                  <button
                    type="button"
                    key={pageNumber}
                    className={
                      pageNumber === page
                        ? 'active-page'
                        : ''
                    }
                    onClick={() =>
                      setPage(
                        pageNumber
                      )
                    }
                  >
                    {pageNumber}
                  </button>
                )
              )}

              <button
                type="button"
                disabled={
                  page ===
                  pagination.totalPages
                }
                onClick={() =>
                  setPage(
                    (current) =>
                      current + 1
                  )
                }
              >
                Next
              </button>
            </nav>
          )}
        </>
      )}
    </main>
  );
}

export default Products;