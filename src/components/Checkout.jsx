import React, { useEffect, useState } from 'react'

import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import AOS from 'aos'
import 'aos/dist/aos.css'
import '../assets/style/style.css'
import { Link, useNavigate } from 'react-router-dom'

const Checkout = ({ cartItems = [] }) => {
  const navigate = useNavigate()

  const [fullName, setFullName] = useState('')
  const [mobile, setMobile] = useState('')
  const [addressLine1, setAddressLine1] = useState('')
  const [addressLine2, setAddressLine2] = useState('')
  const [city, setCity] = useState('')
  const [stateName, setStateName] = useState('')
  const [pincode, setPincode] = useState('')

  const [showReceipt, setShowReceipt] = useState(false)

  const resetForm = () => {
    setFullName('')
    setMobile('')
    setAddressLine1('')
    setAddressLine2('')
    setCity('')
    setStateName('')
    setPincode('')
  }

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      offset: 80,
    })
  }, [])

  const itemsCount = cartItems.reduce(
    (sum, item) => sum + (item.quantity || 1),
    0
  )
  const subtotal = cartItems.reduce((sum, item) => {
    const numericPrice =
      parseFloat(String(item.price).replace(/[^0-9.]/g, '')) || 0
    return sum + numericPrice * (item.quantity || 1)
  }, 0)
  const deliveryFee = cartItems.length ? 4.99 : 0
  const total = subtotal + deliveryFee

  const deliveryDate = (() => {
    const date = new Date()
    date.setDate(date.getDate() + 2)
    return date.toLocaleDateString()
  })()

  const orderId = `BA-${Date.now().toString().slice(-6)}`

  const handlePlaceOrder = () => {
    if (!cartItems.length) return
    setShowReceipt(true)
  }

  const handlePrint = () => {
    const receiptElement = document.getElementById('order-receipt')
    if (!receiptElement) return

    const printWindow = window.open('', 'PRINT', 'height=600,width=800')
    if (!printWindow) return

    printWindow.document.write('<html><head><title>Order Receipt</title>')
    printWindow.document.write('</head><body>')
    printWindow.document.write(receiptElement.outerHTML)
    printWindow.document.write('</body></html>')
    printWindow.document.close()
    printWindow.focus()
    printWindow.print()
    printWindow.close()
  }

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
                <p className="hero-tagline">Secure checkout</p>
                <h1 className="hero-title">
                  Complete your
                  <span> BloomAura order.</span>
                </h1>
                <p className="hero-subtitle">
                  Review your delivery details and confirm your order in a few
                  simple steps.
                </p>
              </div>
              <div className="col-lg-5 d-none d-lg-block">
                <div className="hero-side-panel">
                  <h5>Secure checkout</h5>
                  <ul>
                    <li>Encrypted payment processing.</li>
                    <li>Order confirmation via email.</li>
                    <li>Easy support if plans change.</li>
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
              {/* Left side: address + items + payment (Flipkart-style) */}
              <div className="col-lg-8">
                {/* Step 1: Address */}
                <div className="service-card mb-4">
                  <h2 className="mb-3">1. Delivery address</h2>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Full name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                      />
                    </div>
                    <div className="col-md-6">
                      <input
                        type="tel"
                        className="form-control"
                        placeholder="Mobile number"
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                      />
                    </div>
                    <div className="col-12">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Flat, House no., Building, Company"
                        value={addressLine1}
                        onChange={(e) => setAddressLine1(e.target.value)}
                      />
                    </div>
                    <div className="col-12">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Area, Street, Sector, Village"
                        value={addressLine2}
                        onChange={(e) => setAddressLine2(e.target.value)}
                      />
                    </div>
                    <div className="col-md-4">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="City"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                      />
                    </div>
                    <div className="col-md-4">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="State"
                        value={stateName}
                        onChange={(e) => setStateName(e.target.value)}
                      />
                    </div>
                    <div className="col-md-4">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Pincode"
                        value={pincode}
                        onChange={(e) => setPincode(e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                {/* Step 2: Items */}
                <div className="service-card mb-4">
                  <h2 className="mb-3">2. Order items</h2>
                  {cartItems.length === 0 ? (
                    <p>
                      Your cart is empty.{' '}
                      <Link to="/bouquets">Add bouquets</Link> to continue.
                    </p>
                  ) : (
                    cartItems.map((item) => (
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
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Step 3: Payment */}
                <div className="service-card">
                  <h2 className="mb-3">3. Payment options</h2>
                  <div className="form-check mb-2">
                    <input
                      className="form-check-input"
                      type="radio"
                      name="paymentOption"
                      id="paymentCod"
                      defaultChecked
                    />
                    <label className="form-check-label" htmlFor="paymentCod">
                      Cash on Delivery
                    </label>
                  </div>
                  <div className="form-check mb-2">
                    <input
                      className="form-check-input"
                      type="radio"
                      name="paymentOption"
                      id="paymentCard"
                    />
                    <label className="form-check-label" htmlFor="paymentCard">
                      Credit / Debit Card
                    </label>
                  </div>
                  <div className="form-check mb-2">
                    <input
                      className="form-check-input"
                      type="radio"
                      name="paymentOption"
                      id="paymentUpi"
                    />
                    <label className="form-check-label" htmlFor="paymentUpi">
                      UPI / Wallets
                    </label>
                  </div>
                </div>
              </div>

              {/* Right side: order summary (like Flipkart sidebar) */}
              <div className="col-lg-4">
                <h2>Order summary</h2>
                <div className="service-card">
                  <p>Items: {itemsCount}</p>
                  <p>Subtotal: ${subtotal.toFixed(2)}</p>
                  <p>
                    Delivery:{' '}
                    {deliveryFee ? `$${deliveryFee.toFixed(2)}` : 'Free'}
                  </p>
                  <hr />
                  <p>
                    <strong>Total: ${total.toFixed(2)}</strong>
                  </p>
                  <button
                    className="btn btn-primary w-100"
                    disabled={cartItems.length === 0}
                    onClick={handlePlaceOrder}
                  >
                    Place order
                  </button>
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
              <Link to="/bouquets">Bouquets</Link>
              <Link to="/contact">Contact</Link>
            </div>
          </div>
        </div>
      </footer>

      {showReceipt && (
        <div className="modal-backdrop-custom">
          <div className="modal-dialog-custom">
            <div id="order-receipt" className="service-card">
              <h3 className="mb-3">Order Receipt</h3>
              <p><strong>Order ID:</strong> {orderId}</p>
              <p><strong>Name:</strong> {fullName || 'N/A'}</p>
              <p><strong>Mobile:</strong> {mobile || 'N/A'}</p>
              <p>
                <strong>Address:</strong>{' '}
                {addressLine1 || addressLine2
                  ? `${addressLine1}, ${addressLine2}`
                  : 'N/A'}
              </p>
              <p>
                <strong>City / State / Pincode:</strong>{' '}
                {city || stateName || pincode
                  ? `${city}, ${stateName} - ${pincode}`
                  : 'N/A'}
              </p>
              <p><strong>Delivery date:</strong> {deliveryDate}</p>
              <hr />
              <h5>Products</h5>
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="d-flex justify-content-between mb-1"
                >
                  <span>
                    {item.name} (x{item.quantity || 1})
                  </span>
                  <span>{item.price}</span>
                </div>
              ))}
              <hr />
              <p>Items: {itemsCount}</p>
              <p>Subtotal: ${subtotal.toFixed(2)}</p>
              <p>
                Delivery:{' '}
                {deliveryFee ? `$${deliveryFee.toFixed(2)}` : 'Free'}
              </p>
              <p>
                <strong>Total: ${total.toFixed(2)}</strong>
              </p>
            </div>
            <div className="mt-3 d-flex justify-content-between">
              <button
                className="btn btn-secondary"
                onClick={() => {
                  setShowReceipt(false)
                  resetForm()
                }}
              >
                Done
              </button>
              <button className="btn btn-outline-primary" onClick={handlePrint}>
                Print receipt
              </button>
              <button
                className="btn btn-primary"
                onClick={() => {
                  setShowReceipt(false)
                  navigate('/')
                }}
              >
                Continue shopping
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Checkout