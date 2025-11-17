import React, { useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import AOS from 'aos';
import 'aos/dist/aos.css';
import '../assets/style/style.css';
import { Link } from 'react-router-dom';

const Index = ({ onAddToCart }) => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      offset: 80,
    });
  }, []);

  return (
    <div className="florist-page">
      <header className="florist-header">
        <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm florist-navbar">
          <div className="container">
            <a className="navbar-brand florist-brand" href="#home">
              BloomAura
            </a>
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
                  <Link className="nav-link" to="/cart">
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

        <section id="home" className="florist-hero">
          <div className="container">
            <div className="row align-items-center g-4">
              <div className="col-lg-8" data-aos="fade-right">
                <p className="hero-tagline">Fresh. Fragrant. Handcrafted.</p>
                <h1 className="hero-title">
                  Flowers that speak
                  <span> your heart.</span>
                </h1>
                <p className="hero-subtitle">
                  From everyday blooms to grand celebrations, we curate bespoke
                  arrangements that make every moment unforgettable.
                </p>
                <div className="hero-actions">
                  <Link to="/bouquets" className="btn btn-primary hero-btn-main">
                    Shop Bouquets
                  </Link>
                  <Link to="/services" className="btn btn-outline-secondary hero-btn-secondary">
                    Event Styling
                  </Link>
                </div>
                <div className="hero-meta">
                  <div>
                    <strong>5000+</strong>
                    <span>Happy Customers</span>
                  </div>
                  <div>
                    <strong>Same-Day</strong>
                    <span>Delivery Available</span>
                  </div>
                  <div>
                    <strong>100%</strong>
                    <span>Freshness Guaranteed</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </header>

      <main className="florist-main">
        <section id="bouquets" className="section section-light florist-bouquets" data-aos="fade-up">
          <div className="container">
            <div className="section-header">
              <h2>Featured Bouquets</h2>
              <p>Handpicked arrangements for every mood and occasion.</p>
            </div>
            <div className="row g-4">
              <div className="col-sm-6 col-lg-3">
                <div className="florist-card">
                  <div
                    className="florist-card-image florist-card-image-1"
                    style={{
                      backgroundImage:
                        "url('https://www.fnp.com/images/pr/l/v20250410123806/blooming-radiance-jar_2.jpg')",
                    }}
                  ></div>
                  <div className="florist-card-body">
                    <h3>Rose Radiance</h3>
                    <p>Classic red roses with eucalyptus and baby's breath.</p>
                    <div className="florist-card-footer">
                      <span className="price">$39.99</span>
                      <button
                        className="btn btn-sm btn-outline-primary"
                        onClick={() =>
                          onAddToCart &&
                          onAddToCart({
                            id: 'home-rose-radiance',
                            name: 'Rose Radiance',
                            description:
                              'Classic red roses with eucalyptus and baby\'s breath.',
                            price: '$39.99',
                            image:
                              "url('https://www.fnp.com/images/pr/l/v20250410123806/blooming-radiance-jar_2.jpg')",
                          })
                        }
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-sm-6 col-lg-3">
                <div className="florist-card">
                  <div
                    className="florist-card-image florist-card-image-2"
                    style={{
                      backgroundImage:
                        "url('https://flowersbyb.shop/cdn/shop/files/77F39580-DE79-4060-8631-F71C529FDC02.jpg?v=1724167378')",
                    }}
                  ></div>
                  <div className="florist-card-body">
                    <h3>Sunrise Bliss</h3>
                    <p>Sunny mix of tulips, gerberas, and seasonal greens.</p>
                    <div className="florist-card-footer">
                      <span className="price">$34.50</span>
                      <button
                        className="btn btn-sm btn-outline-primary"
                        onClick={() =>
                          onAddToCart &&
                          onAddToCart({
                            id: 'home-sunrise-bliss',
                            name: 'Sunrise Bliss',
                            description:
                              'Sunny mix of tulips, gerberas, and seasonal greens.',
                            price: '$34.50',
                            image:
                              "url('https://flowersbyb.shop/cdn/shop/files/77F39580-DE79-4060-8631-F71C529FDC02.jpg?v=1724167378')",
                          })
                        }
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-sm-6 col-lg-3">
                <div className="florist-card">
                  <div
                    className="florist-card-image florist-card-image-3"
                    style={{
                      backgroundImage:
                        "url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzorjAt833DKUkdSEXDQzlLfTijOspw-a78Q&s')",
                    }}
                  ></div>
                  <div className="florist-card-body">
                    <h3>Pastel Whisper</h3>
                    <p>Soft pastel mix perfect for birthdays and thank-yous.</p>
                    <div className="florist-card-footer">
                      <span className="price">$29.99</span>
                      <button
                        className="btn btn-sm btn-outline-primary"
                        onClick={() =>
                          onAddToCart &&
                          onAddToCart({
                            id: 'home-pastel-whisper',
                            name: 'Pastel Whisper',
                            description:
                              'Soft pastel mix perfect for birthdays and thank-yous.',
                            price: '$29.99',
                            image:
                              "url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzorjAt833DKUkdSEXDQzlLfTijOspw-a78Q&s')",
                          })
                        }
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-sm-6 col-lg-3">
                <div className="florist-card">
                  <div
                    className="florist-card-image florist-card-image-4"
                    style={{
                      backgroundImage:
                        "url('https://s3-media0.fl.yelpcdn.com/bphoto/S972lcTcBGhVTE-LzUaY6Q/348s.jpg')",
                    }}
                  ></div>
                  <div className="florist-card-body">
                    <h3>Emerald Garden</h3>
                    <p>Lush greens with white lilies for timeless elegance.</p>
                    <div className="florist-card-footer">
                      <span className="price">$44.00</span>
                      <button
                        className="btn btn-sm btn-outline-primary"
                        onClick={() =>
                          onAddToCart &&
                          onAddToCart({
                            id: 'home-emerald-garden',
                            name: 'Emerald Garden',
                            description:
                              'Lush greens with white lilies for timeless elegance.',
                            price: '$44.00',
                            image:
                              "url('https://s3-media0.fl.yelpcdn.com/bphoto/S972lcTcBGhVTE-LzUaY6Q/348s.jpg')",
                          })
                        }
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="section section-contrast florist-about" data-aos="fade-up">
          <div className="container">
            <div className="row align-items-center g-4">
              <div className="col-lg-6">
                <h2>About BloomAura</h2>
                <p>
                  We are a boutique floral studio with a passion for storytelling
                  through flowers. Every arrangement is crafted by hand, using
                  carefully sourced, seasonal blooms.
                </p>
                <ul className="about-list">
                  <li>Same-day delivery across the city.</li>
                  <li>Custom designs for weddings and corporate events.</li>
                  <li>Eco-friendly wrapping and zero-plastic packaging.</li>
                </ul>
              </div>
              <div className="col-lg-6">
                <div className="about-grid">
                  <div className="about-grid-item" data-aos="zoom-in">
                    <h3>Weddings</h3>
                    <p>From intimate ceremonies to grand receptions.</p>
                  </div>
                  <div className="about-grid-item" data-aos="zoom-in" data-aos-delay="100">
                    <h3>Corporate</h3>
                    <p>Elegant florals for offices, launches, and galas.</p>
                  </div>
                  <div className="about-grid-item" data-aos="zoom-in" data-aos-delay="200">
                    <h3>Subscriptions</h3>
                    <p>Weekly and monthly plans for homes and businesses.</p>
                  </div>
                  <div className="about-grid-item" data-aos="zoom-in" data-aos-delay="300">
                    <h3>Workshops</h3>
                    <p>Learn the art of floral design with our experts.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="section section-light florist-services" data-aos="fade-up">
          <div className="container">
            <div className="section-header">
              <h2>Our Services</h2>
              <p>Everything you need, from a single stem to a full event.</p>
            </div>
            <div className="row g-4">
              <div className="col-md-4">
                <div className="service-card">
                  <h3>Same-Day Delivery</h3>
                  <p>Order before 3 PM for same-day delivery within city limits.</p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="service-card">
                  <h3>Custom Events</h3>
                  <p>Tailor-made floral concepts for weddings and special events.</p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="service-card">
                  <h3>Corporate Styling</h3>
                  <p>Weekly florals, reception pieces, and brand launches.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section section-contrast florist-testimonials" data-aos="fade-up">
          <div className="container">
            <div className="section-header">
              <h2>What Our Customers Say</h2>
              <p>Real stories from people who love our flowers.</p>
            </div>
            <div className="row g-4">
              <div className="col-md-4">
                <div className="testimonial-card">
                  <p>
                    1cBloomAura made our wedding absolutely magical. The
                    florals were beyond anything we imagined.1d
                  </p>
                  <span className="testimonial-name">Aarav &amp; Meera</span>
                </div>
              </div>
              <div className="col-md-4">
                <div className="testimonial-card">
                  <p>
                    1cI look forward to my weekly bouquet delivery. Fresh,
                    unique, and always styled beautifully.1d
                  </p>
                  <span className="testimonial-name">Nisha K.</span>
                </div>
              </div>
              <div className="col-md-4">
                <div className="testimonial-card">
                  <p>
                    1cOur office feels so much more welcoming with their
                    corporate arrangements.1d
                  </p>
                  <span className="testimonial-name">GreenLeaf Studios</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section section-light florist-newsletter" data-aos="fade-up">
          <div className="container">
            <div className="row align-items-center g-4">
              <div className="col-lg-6">
                <h2>Stay in Bloom</h2>
                <p>
                  Be the first to know about new collections, offers, and floral
                  workshops.
                </p>
              </div>
              <div className="col-lg-6">
                <form className="newsletter-form">
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter your email"
                  />
                  <button type="submit" className="btn btn-primary">
                    Subscribe
                  </button>
                </form>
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
                Curating thoughtful floral stories for everyday joys and lifed
                defining celebrations.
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
                Mon d Sat: 9:00 AM 11 8:00 PM
                <br />
                Sun: 10:00 AM 11 4:00 PM
              </p>
              <div className="footer-social">
                <a href="#">Instagram</a>
                <a href="#">Facebook</a>
                <a href="#">Pinterest</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>
              &copy; {new Date().getFullYear()} BloomAura. All rights reserved.
            </p>
            <div className="footer-links-inline">
              <a href="#home">Home</a>
              <a href="#services">Services</a>
              <a href="#contact">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;

