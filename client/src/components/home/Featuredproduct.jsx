import { Link } from 'react-router-dom'
import { FaArrowRight } from 'react-icons/fa'
import { featuredProducts } from '../../services/productService'
import ProductCard from '../common/ProductCard'
import './Featuredproduct.css'

const Featuredproduct = () => {
  return (
    <section className="featured container">
      <div className="featured-header">
        <h2>Featured Products</h2>
        <Link to="/shop" className="featured-viewall">
          View all <FaArrowRight />
        </Link>
      </div>

      <div className="featured-grid">
        {featuredProducts.map((product) => (
          <ProductCard product={product} key={product.id} />
        ))}
      </div>
    </section>
  )
}

export default Featuredproduct
