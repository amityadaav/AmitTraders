import { useState } from 'react'
import { FaEnvelope } from 'react-icons/fa'
import './DiscountSection.css'

const DiscountSection = () => {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubmitted(true)
    setEmail('')
  }

  return (
    <section className="discount container">
      <div className="discount-banner">
        <div className="discount-text">
          <span className="discount-eyebrow">10% OFF</span>
          <h2>10% OFF Discount Coupons</h2>
          <p>Subscribe to get 10% OFF on all your purchases.</p>
        </div>

        <form className="discount-form" onSubmit={handleSubmit}>
          <div className="discount-input-wrap">
            <FaEnvelope className="discount-input-icon" />
            <input
              type="email"
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-label="Email address"
              required
            />
          </div>
          <button type="submit" className="discount-submit-btn">
            {submitted ? 'Subscribed!' : 'Email me'}
          </button>
        </form>
      </div>
    </section>
  )
}

export default DiscountSection
