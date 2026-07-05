import { useState } from 'react'
import { FaBoxes, FaTruck, FaHandshake, FaCheckCircle } from 'react-icons/fa'
import { bulkTiers } from '../../services/productService'
import './BulkOrder.css'

const SHOE_TYPES = ['Running shoes', 'Casual sneakers', 'Loafers', 'Sports shoes', 'Kids shoes', 'Mixed / not sure yet']

const BulkOrder = () => {
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    shoeType: SHOE_TYPES[0],
    quantity: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // In production this would POST to a backend / CRM endpoint.
    setSubmitted(true)
  }

  return (
    <main className="bulk-page">
      <section className="bulk-hero">
        <div className="container bulk-hero-inner">
          <span className="bulk-eyebrow">WHOLESALE &amp; BULK ORDERS</span>
          <h1>Buy in Bulk, Pay Less Per Pair</h1>
          <p>
            Whether you're stocking a retail store, kitting out a team, or buying for an
            event, our bulk pricing gets better the more you order. Tell us what you need
            and we'll get back to you with a custom quote within one business day.
          </p>
        </div>
      </section>

      <section className="container bulk-perks">
        <div className="bulk-perk">
          <FaBoxes className="bulk-perk-icon" />
          <h3>Tiered Pricing</h3>
          <p>The more pairs you order, the lower your price per pair.</p>
        </div>
        <div className="bulk-perk">
          <FaTruck className="bulk-perk-icon" />
          <h3>Free Freight</h3>
          <p>Free shipping included on all bulk orders over 48 pairs.</p>
        </div>
        <div className="bulk-perk">
          <FaHandshake className="bulk-perk-icon" />
          <h3>Dedicated Support</h3>
          <p>A real person to help with sizing runs, branding, and timelines.</p>
        </div>
      </section>

      <section className="container bulk-tiers-section">
        <h2>Bulk Pricing Tiers</h2>
        <p className="bulk-tiers-sub">Indicative pricing — final quote depends on style and customization.</p>

        <div className="bulk-tiers-grid">
          {bulkTiers.map((tier) => (
            <div className="bulk-tier-card" key={tier.id}>
              <p className="bulk-tier-range">{tier.range}</p>
              <p className="bulk-tier-discount">{tier.discount}</p>
              <p className="bulk-tier-price">{tier.pricePerPair}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container bulk-form-section">
        <div className="bulk-form-wrap">
          <div className="bulk-form-intro">
            <h2>Request a Quote</h2>
            <p>
              Fill in a few details about your order and our wholesale team will reach
              out with pricing, lead times, and available styles.
            </p>
          </div>

          {submitted ? (
            <div className="bulk-form-success">
              <FaCheckCircle className="bulk-success-icon" />
              <h3>Request received</h3>
              <p>Thanks{form.name ? `, ${form.name}` : ''} — our wholesale team will email you within one business day.</p>
            </div>
          ) : (
            <form className="bulk-form" onSubmit={handleSubmit}>
              <div className="bulk-form-row">
                <label>
                  Full name
                  <input type="text" name="name" value={form.name} onChange={handleChange} required placeholder="Your name" />
                </label>
                <label>
                  Company / store name
                  <input type="text" name="company" value={form.company} onChange={handleChange} placeholder="Optional" />
                </label>
              </div>

              <div className="bulk-form-row">
                <label>
                  Email
                  <input type="email" name="email" value={form.email} onChange={handleChange} required placeholder="you@company.com" />
                </label>
                <label>
                  Phone
                  <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="Optional" />
                </label>
              </div>

              <div className="bulk-form-row">
                <label>
                  Shoe type
                  <select name="shoeType" value={form.shoeType} onChange={handleChange}>
                    {SHOE_TYPES.map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </label>
                <label>
                  Approx. quantity (pairs)
                  <input type="number" min="12" name="quantity" value={form.quantity} onChange={handleChange} required placeholder="e.g. 50" />
                </label>
              </div>

              <label className="bulk-form-full">
                Anything else we should know?
                <textarea
                  name="message"
                  rows="4"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Sizes needed, branding requests, delivery timeline, etc."
                />
              </label>

              <button type="submit" className="bulk-form-submit">Request Quote</button>
            </form>
          )}
        </div>
      </section>
    </main>
  )
}

export default BulkOrder