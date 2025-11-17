import React, { useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import AOS from 'aos';
import 'aos/dist/aos.css';
import '../assets/style/style.css';
import { Link, useNavigate } from 'react-router-dom';

const Cart = ({ cartItems = [], onRemoveFromCart }) => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      offset: 80,
    });
  }, []);

  const navigate = useNavigate();

  const itemsCount = cartItems.reduce((sum, item) => sum + (item.quantity || 1), 0);
  const subtotal = cartItems.reduce((sum, item) => {
    const numericPrice = parseFloat(String(item.price).replace(/[^0-9.]/g, '')) || 0;
    return sum + numericPrice * (item.quantity || 1);
  }, 0);

  return (
    <div className="florist-page cart-page">
      <header className="florist-header">
        <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm florist-navbar">
          <div className="container">
            <Link className="navbar-brand florist-brand" to="/">
              BloomAura
            </Link>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNav"
              aria-controls="navbarNav"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav ms-auto mb-2 mb-lg-0 florist-nav-links">
                <li className="nav-item">
                  <Link className="nav-link" to="/">
                    Home
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/bouquets">
                    Bouquets
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/services">
                    Services
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/about">
                    About
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/contact">
                    Contact
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link active" to="/cart">
                    Cart
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/login">
                    Login
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </nav>

        <section className="florist-hero" data-aos="fade-down">
          <div className="container">
            <div className="row align-items-center g-4">
              <div className="col-lg-7">
                <p className="hero-tagline">Your selections</p>
                <h1 className="hero-title">
                  Review your
                  <span> BloomAura cart.</span>
                </h1>
                <p className="hero-subtitle">
                  You can adjust quantities, update choices, or continue shopping
                  before you check out.
                </p>
              </div>
              <div className="col-lg-5 d-none d-lg-block">
                <div className="hero-side-panel">
                  <h5>Checkout with confidence</h5>
                  <ul>
                    <li>Freshness guaranteed on every order.</li>
                    <li>Secure online payments.</li>
                    <li>Friendly support if you need changes.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      </header>

      <main className="florist-main">
        <section className="section section-light" data-aos="fade-up">
          <div className="container">
            <div className="row g-4">
              <div className="col-lg-8">
                <h2>Your cart</h2>
                {cartItems.length === 0 ? (
                  <div className="service-card">
                    <p>
                      Your cart is currently empty. Browse our{' '}
                      <Link to="/bouquets">bouquets</Link>{' '}
                      to find something you love.
                    </p>
                  </div>
                ) : (
                  <div className="service-card">
                    {cartItems.map((item) => (
                      <div
                        key={item.id}
                        className="d-flex justify-content-between align-items-center mb-3"
                      >
                        <div className="d-flex align-items-center">
                          <div
                            className="me-3"
                            style={{
                              width: 60,
                              height: 60,
                              borderRadius: 8,
                              backgroundSize: 'cover',
                              backgroundPosition: 'center',
                              backgroundImage: item.image,
                            }}
                          ></div>
                          <div>
                            <h5 className="mb-1">{item.name}</h5>
                            <small>{item.description}</small>
                          </div>
                        </div>
                        <div className="text-end">
                          <div>Qty: {item.quantity || 1}</div>
                          <div>{item.price}</div>
                          <button
                            className="btn btn-sm btn-outline-danger mt-2"
                            onClick={() =>
                              onRemoveFromCart && onRemoveFromCart(item.id)
                            }
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div className="col-lg-4">
                <h2>Order summary</h2>
                <div className="service-card">
                  <p>Items: {itemsCount}</p>
                  <p>Subtotal: ${subtotal.toFixed(2)}</p>
                  <Link to="/checkout"
                    className="btn btn-primary w-100"
                    disabled={cartItems.length === 0}
                  >
                    Proceed to checkout
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="florist-footer">
        <div className="container">
          <div className="row g-4 footer-main">
            <div className="col-md-4 footer-column">
              <h3 className="footer-brand">BloomAura</h3>
              <p>
                Curating thoughtful floral stories for everyday joys and
                life-defining celebrations.
              </p>
            </div>
            <div className="col-md-4 footer-column">
              <h5>Visit Us</h5>
              <p>
                21, Petal Lane,
                <br />
                Greenview District,
                <br />
                Your City, 123456
              </p>
              <p>
                <strong>Call:</strong> +91-98765-43210
                <br />
                <strong>Email:</strong> hello@bloomaura.florist
              </p>
            </div>
            <div className="col-md-4 footer-column">
              <h5>Hours &amp; Social</h5>
              <p>
                Mon - Sat: 9:00 AM – 8:00 PM
                <br />
                Sun: 10:00 AM – 4:00 PM
              </p>
              <div className="footer-social">
                <a href="#">Instagram</a>
                <a href="#">Facebook</a>
                <a href="#">Pinterest</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} BloomAura. All rights reserved.</p>
            <div className="footer-links-inline">
              <Link to="/">Home</Link>
              <Link to="/cart">Cart</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Cart;

