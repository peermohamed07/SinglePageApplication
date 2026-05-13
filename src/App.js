import { useEffect, useMemo, useState } from 'react';
import './App.css';

const API_URL = 'https://fakestoreapi.com/products';

const fallbackProducts = [
  {
    id: 1,
    title: 'Everyday Canvas Backpack',
    price: 48.5,
    category: 'bags',
    description: 'A durable canvas backpack with padded storage for daily essentials.',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80',
    rating: { rate: 4.6, count: 128 },
  },
  {
    id: 2,
    title: 'Wireless Studio Headphones',
    price: 89.99,
    category: 'electronics',  
    description: 'Comfortable over-ear headphones with crisp audio and long battery life.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
    rating: { rate: 4.8, count: 214 },
  },
  {
    id: 3,
    title: 'Minimal Desk Lamp',
    price: 34.25,
    category: 'home',
    description: 'A focused LED desk lamp with adjustable brightness for workspaces.',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80',
    rating: { rate: 4.3, count: 76 },
  },
  {
    id: 4,
    title: 'Cotton Relaxed Shirt',
    price: 29.99,
    category: 'clothing',
    description: 'Soft cotton shirt with a relaxed fit for effortless casual style.',
    image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=600&q=80',
    rating: { rate: 4.1, count: 89 },
  },
  {
    id: 5,
    title: 'Ceramic Coffee Set',
    price: 42,
    category: 'home',
    description: 'Two hand-finished ceramic mugs with a matching pour-over dripper.',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80',
    rating: { rate: 4.7, count: 142 },
  },
  {
    id: 6,
    title: 'Running Performance Shoes',
    price: 119.95,
    category: 'footwear',
    description: 'Lightweight running shoes built for comfort, grip, and daily miles.',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80',
    rating: { rate: 4.5, count: 167 },
  },
];

const getRating = (product) => product.rating?.rate ?? 0;

function App() {
  const [products, setProducts] = useState(fallbackProducts);
  const [status, setStatus] = useState('loading');
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function loadProducts() {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error('Unable to load products');
        }

        const data = await response.json();

        if (isMounted) {
          setProducts(data);
          setStatus('ready');
        }
      } catch (error) {
        if (isMounted) {
          setProducts(fallbackProducts);
          setStatus('fallback');
        }
      }
    }

    loadProducts();

    return () => {
      isMounted = false;
    };
  }, []);

  const categories = useMemo(() => {
    const uniqueCategories = [...new Set(products.map((product) => product.category))];
    return uniqueCategories.sort((a, b) => a.localeCompare(b));
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products
      .filter((product) => {
        const matchesCategory = category === 'all' || product.category === category;
        const query = searchTerm.trim().toLowerCase();
        const matchesSearch =
          product.title.toLowerCase().includes(query) ||
          product.description.toLowerCase().includes(query);

        return matchesCategory && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === 'price-low') {
          return a.price - b.price;
        }

        if (sortBy === 'price-high') {
          return b.price - a.price;
        }

        if (sortBy === 'rating') {
          return getRating(b) - getRating(a);
        }

        if (sortBy === 'name') {
          return a.title.localeCompare(b.title);
        }

        return a.id - b.id;
      });
  }, [category, products, searchTerm, sortBy]);

  useEffect(() => {
    function closeOnEscape(event) {
      if (event.key === 'Escape') {
        setSelectedProduct(null);
      }
    }

    window.addEventListener('keydown', closeOnEscape);

    return () => {
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, []);

  return (
    <main className="app-shell">
      <section className="hero-section">
        <div className="container">
          <div className="row align-items-end g-4">
            <div className="col-lg-7">
              <p className="section-kicker">Product Explorer</p>
              <h1>Find products faster with search, filters, and sorting.</h1>
              <p className="hero-copy">
                Browse a responsive React product catalogue powered by a public API, with
                local fallback data ready when the network is unavailable.
              </p>
            </div>
            <div className="col-lg-5">
              <div className="stats-panel">
                <span>{filteredProducts.length}</span>
                <p>items shown from {products.length} available products</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container pb-5">
        <div className="filter-bar">
          <div>
            <label htmlFor="search" className="form-label">Search products</label>
            <input
              id="search"
              className="form-control"
              type="search"
              placeholder="Search by title or description"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>

          <div>
            <label htmlFor="category" className="form-label">Category</label>
            <select
              id="category"
              className="form-select"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              <option value="all">All categories</option>
              {categories.map((itemCategory) => (
                <option key={itemCategory} value={itemCategory}>
                  {itemCategory}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="sort" className="form-label">Sort by</label>
            <select
              id="sort"
              className="form-select"
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
            >
              <option value="featured">Featured</option>
              <option value="name">Name A-Z</option>
              <option value="price-low">Price: low to high</option>
              <option value="price-high">Price: high to low</option>
              <option value="rating">Highest rated</option>
            </select>
          </div>
        </div>

        {status === 'loading' && (
          <div className="status-banner">Loading products from Fake Store API...</div>
        )}

        {status === 'fallback' && (
          <div className="status-banner">
            Public API is unavailable right now, so mock data is being shown.
          </div>
        )}

        {filteredProducts.length > 0 ? (
          <div className="row g-4">
            {filteredProducts.map((product) => (
              <div className="col-sm-6 col-lg-4 col-xl-3" key={product.id}>
                <article className="product-card">
                  <div className="product-image-wrap">
                    <img src={product.image} alt={product.title} />
                  </div>
                  <div className="product-card-body">
                    <div className="product-meta">
                      <span>{product.category}</span>
                      <strong>{getRating(product).toFixed(1)} rating</strong>
                    </div>
                    <h2>{product.title}</h2>
                    <p>{product.description}</p>
                    <div className="product-footer">
                      <span>${product.price.toFixed(2)}</span>
                      <button
                        className="btn btn-sm btn-outline-dark"
                        type="button"
                        onClick={() => setSelectedProduct(product)}
                      >
                        View
                      </button>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h2>No products found</h2>
            <p>Try another keyword, category, or sort option.</p>
          </div>
        )}
      </section>

      {selectedProduct && (
        <div
          className="product-modal-backdrop"
          role="presentation"
          onClick={() => setSelectedProduct(null)}
        >
          <section
            aria-labelledby="product-modal-title"
            aria-modal="true"
            className="product-modal"
            role="dialog"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              aria-label="Close product details"
              className="modal-close"
              type="button"
              onClick={() => setSelectedProduct(null)}
            >
              &times;
            </button>
            <div className="modal-product-grid">
              <div className="modal-image-wrap">
                <img src={selectedProduct.image} alt={selectedProduct.title} />
              </div>
              <div className="modal-content">
                <p className="modal-category">{selectedProduct.category}</p>
                <h2 id="product-modal-title">{selectedProduct.title}</h2>
                <p className="modal-description">{selectedProduct.description}</p>
                <div className="modal-details">
                  <span>
                    <strong>${selectedProduct.price.toFixed(2)}</strong>
                    Price
                  </span>
                  <span>
                    <strong>{getRating(selectedProduct).toFixed(1)}</strong>
                    Rating
                  </span>
                  <span>
                    <strong>{selectedProduct.rating?.count ?? 'N/A'}</strong>
                    Reviews
                  </span>
                </div>
                <button className="btn btn-dark w-100" type="button">
                  Add to Wishlist
                </button>
              </div>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}

export default App;
