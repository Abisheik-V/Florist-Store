import React, { useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import AOS from 'aos';
import 'aos/dist/aos.css';
import '../assets/style/style.css';
import { Link } from 'react-router-dom';

const Services = () => {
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
                  <Link className="nav-link active" to="/services">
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

        <section className="florist-hero" data-aos="fade-down">
          <div className="container">
            <div className="row align-items-center g-4">
              <div className="col-lg-7">
                <p className="hero-tagline">Tailored floral services</p>
                <h1 className="hero-title">
                  Thoughtfully designed
                  <span> for every occasion.</span>
                </h1>
                <p className="hero-subtitle">
                  From intimate gatherings to large-scale events, BloomAura offers
                  end-to-end floral styling, delivery, and on-site support.
                </p>
              </div>
              <div className="col-lg-5 d-none d-lg-block">
                <div className="hero-side-panel">
                  <h5>Service highlights</h5>
                  <ul>
                    <li>Full wedding & event styling.</li>
                    <li>Corporate subscriptions for offices.</li>
                    <li>On-site setup and teardown support.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      </header>

      <main className="florist-main">
        <section className="section section-light florist-services" data-aos="fade-up">
          <div className="container">
            <div className="section-header">
              <h2>What We Offer</h2>
              <p>Flexible services crafted to match your story, style, and budget.</p>
            </div>
            <div className="row g-4">
              <div className="col-md-4">
                <div className="service-card">
                  <h3>Wedding Florals</h3>
                  <p>
                    Complete wedding styling including bridal bouquets, mandap/altar
                    florals, table centers, and entry decor.
                  </p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="service-card">
                  <h3>Event Styling</h3>
                  <p>
                    Design-forward florals for birthdays, baby showers, launches, and
                    milestone celebrations.
                  </p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="service-card">
                  <h3>Corporate Solutions</h3>
                  <p>
                    Weekly office arrangements, reception florals, and brand-centric
                    designs for corporate events.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section section-contrast" data-aos="fade-up">
          <div className="container">
            <div className="row g-4">
              <div className="col-lg-6">
                <h2>Subscription Plans</h2>
                <p>
                  Keep your home or workspace blooming with fresh flowers delivered on a
                  schedule that suits you.
                </p>
                <ul className="about-list">
                  <li>Weekly, bi-weekly, and monthly delivery options.</li>
                  <li>Curated by our florists based on seasonal availability.</li>
                  <li>Flexible pauses and plan upgrades.</li>
                </ul>
              </div>
              <div className="col-lg-6">
                <h2>Workshops & Experiences</h2>
                <p>
                  Host interactive floral workshops for teams, bridal parties, or
                  community events.
                </p>
                <ul className="about-list">
                  <li>Hands-on bouquet and centerpiece making.</li>
                  <li>Guided by our in-house floral designers.</li>
                  <li>Customizable themes and formats.</li>
                </ul>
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
                Curating thoughtful floral stories for everyday joys and life-defining
                celebrations.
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
              <Link to="/services">Services</Link>
              <Link to="/contact">Contact</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Services;

