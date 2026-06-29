import { FaArrowRight, FaChevronLeft } from 'react-icons/fa'
import './HeroSection.css'

const HeroSection = () => {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div
          className="hero-banner hero-banner-main"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=1200&auto=format&fit=crop')",
          }}
        >
          <div className="hero-banner-content">
            <h1>
              Stylish shoes
              <br />
              for Women
            </h1>
            <a href="/women" className="hero-link">
              SHOP NOW <FaArrowRight />
            </a>
          </div>
        </div>

        <div className="hero-side">
          <div className="hero-banner hero-banner-small hero-banner-red">
            <div className="hero-banner-content">
              <h2>Sports Wear</h2>
              <a href="/shop" className="hero-link hero-link-light">
                SHOP NOW <FaArrowRight />
              </a>
            </div>
          </div>

          <div className="hero-banner hero-banner-small hero-banner-orange">
            <div className="hero-banner-content">
              <h2>
                Fashion
                <br />
                Shoes
              </h2>
              <a href="/shop" className="hero-link hero-link-light">
                SHOP NOW <FaArrowRight />
              </a>
            </div>
          </div>
        </div>
      </div>

      <button className="hero-slider-arrow" aria-label="Previous slide">
        <FaChevronLeft />
      </button>
    </section>
  )
}

export default HeroSection
