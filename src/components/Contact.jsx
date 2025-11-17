import React, { useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import AOS from 'aos';
import 'aos/dist/aos.css';
import '../assets/style/style.css';
import { Link } from 'react-router-dom';

const Contact = () => {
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
                  <Link className="nav-link" to="/about">
                    About
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link active" to="/contact">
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
                <p className="hero-tagline">We'd love to hear from you</p>
                <h1 className="hero-title">
                  Let&apos;s plan your
                  <span> next floral moment.</span>
                </h1>
                <p className="hero-subtitle">
                  Share a few details about your occasion or enquiry and our team will
                  get back to you with ideas, availability, and pricing.
                </p>
              </div>
              <div className="col-lg-5 d-none d-lg-block">
                <div className="hero-side-panel">
                  <h5>Quick details</h5>
                  <ul>
                    <li>Same-day delivery on select bouquets.</li>
                    <li>Studio open 7 days a week.</li>
                    <li>Custom quotes for weddings & events.</li>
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
              <div className="col-lg-7">
                <h2>Send us a message</h2>
                <form className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label">Name</label>
                    <input type="text" className="form-control" placeholder="Your full name" />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Email</label>
                    <input type="email" className="form-control" placeholder="you@example.com" />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Phone</label>
                    <input type="tel" className="form-control" placeholder="Contact number" />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Occasion</label>
                    <input type="text" className="form-control" placeholder="Birthday, wedding, office, etc." />
                  </div>
                  <div className="col-12">
                    <label className="form-label">Message</label>
                    <textarea
                      className="form-control"
                      rows="4"
                      placeholder="Share any details, colours, dates, or ideas you have in mind."
                    ></textarea>
                  </div>
                  <div className="col-12">
                    <button type="submit" className="btn btn-primary">
                      Submit enquiry
                    </button>
                  </div>
                </form>
              </div>

              <div className="col-lg-5">
                <h2>Visit &amp; contact</h2>
                <p>
                  <strong>Studio:</strong>
                  <br />
                  21, Petal Lane,
                  <br />
                  Greenview District,
                  <br />
                  Your City, 123456
                </p>
                <p>
                  <strong>Phone:</strong> +91-98765-43210
                  <br />
                  <strong>Email:</strong> hello@bloomaura.florist
                </p>
                <p>
                  <strong>Timings:</strong>
                  <br />
                  Mon - Sat: 9:00 AM – 8:00 PM
                  <br />
                  Sun: 10:00 AM – 4:00 PM
                </p>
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
              <Link to="/contact">Contact</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Contact;

