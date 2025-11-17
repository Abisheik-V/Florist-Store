import React, { useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import AOS from 'aos';
import 'aos/dist/aos.css';
import '../assets/style/style.css';
import { Link } from 'react-router-dom';

const About = () => {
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
                  <Link className="nav-link active" to="/about">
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

        <section className="florist-hero" data-aos="fade-down">
          <div className="container">
            <div className="row align-items-center g-4">
              <div className="col-lg-7">
                <p className="hero-tagline">Our story</p>
                <h1 className="hero-title">
                  BloomAura is where
                  <span> stories meet stems.</span>
                </h1>
                <p className="hero-subtitle">
                  What began as a small home studio has blossomed into a boutique
                  floral house, crafting heartfelt arrangements for people and
                  brands across the city.
                </p>
              </div>
              <div className="col-lg-5 d-none d-lg-block" data-aos="fade-left">
                <div className="hero-side-panel">
                  <h5>What makes us different</h5>
                  <ul>
                    <li>Design-led florals crafted in our studio.</li>
                    <li>Seasonal sourcing from trusted local growers.</li>
                    <li>Thoughtful service from enquiry to delivery.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      </header>

      <main className="florist-main">
        <section className="section section-light florist-about" data-aos="fade-up">
          <div className="container">
            <div className="row g-4 align-items-start">
              <div className="col-lg-6">
                <h2>Rooted in thoughtful design</h2>
                <p>
                  At BloomAura, we see flowers as a language. Every stem, texture,
                  and color is chosen with intention to reflect the emotion behind
                  your gesture.
                </p>
                <p>
                  We work with local growers wherever possible, prioritising
                  freshness, seasonality, and mindful sourcing.
                </p>
              </div>
              <div className="col-lg-6">
                <h2>What matters to us</h2>
                <ul className="about-list">
                  <li>Fresh, seasonal blooms styled by hand in our studio.</li>
                  <li>Honest, transparent recommendations for every budget.</li>
                  <li>Sustainable choices like reusable vases and low-plastic wraps.</li>
                  <li>Warm, responsive support from enquiry to delivery.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="section section-contrast" data-aos="fade-up">
          <div className="container">
            <div className="section-header">
              <h2>Why customers choose BloomAura</h2>
              <p>Design, reliability, and the little details that make it personal.</p>
            </div>
            <div className="row g-4">
              <div className="col-md-4">
                <div className="service-card">
                  <h3>Design-first approach</h3>
                  <p>
                    Each arrangement is custom-composed to match your story,
                    whether it&apos;s a quiet thank-you or a grand celebration.
                  </p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="service-card">
                  <h3>Dependable delivery</h3>
                  <p>
                    Same-day options, careful handling, and real-time support
                    for time-sensitive orders.
                  </p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="service-card">
                  <h3>Long-term relationships</h3>
                  <p>
                    From first bouquets to annual events, we grow with our
                    clients and their milestones.
                  </p>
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
              <Link to="/about">About</Link>
              <Link to="/contact">Contact</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default About;

