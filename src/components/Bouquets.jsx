import React, { useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import AOS from 'aos';
import 'aos/dist/aos.css';
import '../assets/style/style.css';
import { Link } from 'react-router-dom';

const bouquetProducts = [
  {
    id: 1,
    name: 'Rose Radiance Deluxe',
    description: 'A lush bouquet of long-stemmed red roses with eucalyptus.',
    price: '$59.99',
    image:
      "url('https://imgcdn.floweraura.com/red-radiance-birthday-roses-9764150fl-E.jpg')",
  },
  {
    id: 2,
    name: 'Sunrise Bliss Grande',
    description: 'Vibrant mix of tulips, gerberas, and seasonal yellows.',
    price: '$49.50',
    image:
      "url('https://imgcdn.floweraura.com/eternal-sunshine-9773070fl-A_0.jpg')",
  },
  {
    id: 3,
    name: 'Pastel Whisper Box',
    description: 'Soft pastel blooms in a hat box, perfect for gifting.',
    price: '$44.00',
    image:
      "url('https://cms.gaiauae.com/uploads/Whats_App_Image_2025_04_23_at_11_30_09_d4c74bc8ca.jpeg')",
  },
  {
    id: 4,
    name: 'Emerald Garden Luxe',
    description: 'Green foliage and white lilies for timeless elegance.',
    price: '$64.00',
    image:
      "url('https://s3-media0.fl.yelpcdn.com/bphoto/fDR8ZJBV1YIfV92nAN-N4Q/348s.jpg')",
  },
  {
    id: 5,
    name: 'Blush Romance',
    description: 'Blush roses, carnations, and baby’s breath in a wrap.',
    price: '$39.50',
    image:
      "url('https://images.pexels.com/photos/433527/pexels-photo-433527.jpeg')",
  },
  {
    id: 6,
    name: 'Lavender Fields',
    description: 'Lavender tones with lisianthus and seasonal fillers.',
    price: '$42.00',
    image:
      "url('https://flowerpowerindia.com/cdn/shop/files/Lavender-Field-01.png?v=1743248210&width=1400')",
  },
  {
    id: 7,
    name: 'Peony Dream',
    description: 'Full, fluffy peonies mixed with garden roses and greens.',
    price: '$69.00',
    image:
      "url('https://images.pexels.com/photos/931154/pexels-photo-931154.jpeg')",
  },
  {
    id: 8,
    name: 'Citrus Burst',
    description: 'Bright orange and yellow blooms with playful textures.',
    price: '$46.50',
    image:
      "url('https://www.wonderlandfloralart.com/wp-content/uploads/2022/09/Citrus-Burst-bright-flowers.jpg')",
  },
  {
    id: 9,
    name: 'White Serenity',
    description: 'All-white arrangement with roses, lilies, and seasonal stems.',
    price: '$55.00',
    image:
      "url('https://static-assets-prod.fnp.com/images/pr/l/v20240405174328/elegant-white-lily-serenity_1.jpg')",
  },
  {
    id: 10,
    name: 'Wild Meadow',
    description: 'Loose, wildflower-inspired bouquet with seasonal picks.',
    price: '$48.00',
    image:
      "url('https://www.regencyflowerscrayford.co.uk/upload/mt/reg604/products/th_202050086-wild-meadow.jpg')",
  },
];

const Bouquets = ({ onAddToCart }) => {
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
                  <Link className="nav-link active" to="/bouquets">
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

        <section className="florist-hero bouquets-hero" data-aos="fade-down">
          <div className="container">
            <div className="row align-items-center g-4">
              <div className="col-lg-7">
                <p className="hero-tagline">Curated collections</p>
                <h1 className="hero-title">
                  Discover our signature
                  <span> bouquet designs.</span>
                </h1>
                <p className="hero-subtitle">
                  Browse handpicked arrangements crafted for birthdays, anniversaries,
                  celebrations, and everyday moments that deserve flowers.
                </p>
              </div>
              <div className="col-lg-5 d-none d-lg-block">
                <div className="hero-side-panel">
                  <h5>Best for</h5>
                  <ul>
                    <li>Birthdays & anniversaries.</li>
                    <li>Thank-you and get-well gestures.</li>
                    <li>Everyday "just because" surprises.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      </header>

      <main className="florist-main">
        <section className="section section-light florist-bouquets" data-aos="fade-up">
          <div className="container">
            <div className="section-header">
              <h2>All Bouquets</h2>
              <p>Choose from our bestselling collections, made fresh to order.</p>
            </div>
            <div className="row g-4">
              {bouquetProducts.map((item) => (
                <div className="col-sm-6 col-lg-4" key={item.id}>
                  <div className="florist-card">
                    <div
                      className="florist-card-image"
                      style={{ backgroundImage: item.image }}
                    ></div>
                    <div className="florist-card-body">
                      <h3>{item.name}</h3>
                      <p>{item.description}</p>
                      <div className="florist-card-footer">
                        <span className="price">{item.price}</span>
                        <button
                          className="btn btn-sm btn-outline-primary"
                          onClick={() => onAddToCart && onAddToCart(item)}
                        >
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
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
              <Link to="/bouquets">Bouquets</Link>
              <Link to="/contact">Contact</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Bouquets;

