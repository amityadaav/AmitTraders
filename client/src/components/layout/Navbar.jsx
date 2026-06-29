
import { useState } from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaUser,
  FaShoppingCart,
  FaBars,
  FaTimes,
  FaShippingFast,
  FaPercent,
  FaGift,
  FaTag
} from 'react-icons/fa'

import { selectCartCount } from '../../redux/slices/cartSlice'
import { useCartUI } from '../../context/CartUIContext'
import './Navbar.css'

const NAV_LINKS = [
  { label: 'HOME', path: '/' },
  { label: 'MEN', path: '/men' },
  { label: 'WOMEN', path: '/women' },
  { label: 'PAGE', path: '/page' },
  { label: 'SHOP', path: '/shop' },
  { label: 'SALE', path: '/sale' },
]

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const cartCount = useSelector(selectCartCount)
  const { openCart } = useCartUI()

  const closeMenu = () => setMenuOpen(false)

  const handleCartClick = (e) => {
    e.preventDefault()
    closeMenu()
    openCart()
  }

  return (
    <header className="navbar">
      <div className="navbar-topbar">
        <div className="container navbar-topbar-inner">
          <div className="navbar-socials">
            <a href="#" aria-label="Facebook"><FaFacebookF /></a>
            <a href="#" aria-label="Instagram"><FaInstagram /></a>
            <a href="#" aria-label="YouTube"><FaYoutube /></a>
          </div>
<div className="navbar-offer">
  <div className="navbar-offer-track">

    <span>
      <FaShippingFast className="offer-icon" />
      <strong>Free Shipping</strong> on all orders above $100
    </span>

    <span>
      <FaPercent className="offer-icon" />
      <strong>Flat 20% OFF</strong> on your first order
    </span>

    <span>
      <FaGift className="offer-icon" />
      <strong>Buy 2 Get 1 Free</strong> on selected shoes
    </span>

    <span>
      <FaTag className="offer-icon" />
      <strong>Weekend Sale</strong> Up to 50% OFF
    </span>

  </div>
</div>
        </div>
      </div>

      <div className="navbar-main">
        <div className="container navbar-main-inner">
          <button
            className="navbar-burger"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>

          <Link to="/" className="navbar-logo" onClick={closeMenu}>
            <span className="navbar-logo-script">Amit</span>
            <span className="navbar-logo-sub">Traders</span>
          </Link>

          <nav className={`navbar-links ${menuOpen ? 'is-open' : ''}`}>
            {NAV_LINKS.map((link) => (
              <Link key={link.label} to={link.path} onClick={closeMenu}>
                {link.label}
              </Link>
            ))}

            {/* Topbar content reappears here on small screens when the menu is open */}
          </nav>

          <div className="navbar-actions">
            <Link to="/bulk-order" className="navbar-pro-btn">Get Bulk</Link>
            <button
              onClick={handleCartClick}
              aria-label="Open cart"
              className="navbar-icon navbar-cart"
            >
              <FaShoppingCart />
              {cartCount > 0 && <span className="navbar-cart-badge">{cartCount}</span>}
            </button>
            <Link to="/account" aria-label="Account" className="navbar-icon">
              <FaUser />
            </Link>
          </div>
        </div>
      </div>

      {menuOpen && <button className="navbar-overlay" onClick={closeMenu} aria-label="Close menu" />}
    </header>
  )
}

export default Navbar