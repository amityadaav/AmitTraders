import { Link } from 'react-router-dom'
import { FaArrowRight, FaBoxOpen } from 'react-icons/fa'
import './BulkPromo.css'

const BulkPromo = () => {
  return (
    <section className="bulk-promo container">
      <div className="bulk-promo-card">
        <div className="bulk-promo-icon-wrap">
          <FaBoxOpen />
        </div>
        <div className="bulk-promo-text">
          <span className="bulk-promo-eyebrow">FOR RETAILERS &amp; TEAMS</span>
          <h2>Buying for a store, school, or event?</h2>
          <p>Get wholesale pricing on orders of 12 pairs or more — the more you buy, the more you save.</p>
        </div>
        <Link to="/bulk-order" className="bulk-promo-cta">
          Get Bulk Pricing <FaArrowRight />
        </Link>
      </div>
    </section>
  )
}

export default BulkPromo
