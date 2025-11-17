import React, { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Index from './components/Index.jsx'
import Bouquets from './components/Bouquets.jsx'
import Services from './components/Services.jsx'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import Cart from './components/Cart.jsx'
import Login from './components/Login.jsx'
import Checkout from './components/Checkout.jsx'

function App() {
  const [cartItems, setCartItems] = useState([])

  const handleAddToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...prev, { ...product, quantity: 1 }]
    })
  }

  const handleRemoveFromCart = (productId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId))
  }

  return (
    <BrowserRouter basename="/Florist-Store">
      <Routes>
        <Route path="/" element={<Index onAddToCart={handleAddToCart} />} />
        <Route path="/bouquets" element={<Bouquets onAddToCart={handleAddToCart} />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route
          path="/cart"
          element={<Cart cartItems={cartItems} onRemoveFromCart={handleRemoveFromCart} />}
        />
        <Route
          path="/checkout"
          element={<Checkout cartItems={cartItems} />}
        />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
