import { FaFacebookF, FaInstagram, FaYoutube, FaTwitter } from 'react-icons/fa'
import './Footer.css'

const FOOTER_COLUMNS = [
  {
    title: 'SHOP',
    links: ['Men', 'Women', 'Kids', 'New Arrivals', 'Sale'],
  },
  {
    title: 'HELP',
    links: ['Track Order', 'Returns', 'Shipping', 'FAQs', 'Contact Us'],
  },
  {
    title: 'ABOUT',
    links: ['Our Story', 'Careers', 'Press', 'Sustainability', 'Stores'],
  },
]

const Footer = () => {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer-top">

        <div className="footer-brand">
          <span className="footer-logo">Amit Traders</span>

          <p className="footer-tagline">
            Discover stylish, comfortable footwear made for every step.
            Free shipping on orders over $100.
          </p>

          <div className="footer-socials">
            <a href="#" aria-label="Facebook"><FaFacebookF /></a>
            <a href="#" aria-label="Instagram"><FaInstagram /></a>
            <a href="#" aria-label="YouTube"><FaYoutube /></a>
            <a href="#" aria-label="Twitter"><FaTwitter /></a>
          </div>
        </div>

        <div className="footer-links">
          {FOOTER_COLUMNS.map((col) => (
            <div className="footer-col" key={col.title}>
              <h4>{col.title}</h4>

              <ul>
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#">{link}</a>
                  </li>
                ))}
              </ul>

            </div>
          ))}
        </div>

      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© {year} Amit Traders. All rights reserved.</p>
          <p>Crafted with care for shoe lovers everywhere.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer