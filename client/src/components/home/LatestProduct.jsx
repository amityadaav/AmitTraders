import { Link } from 'react-router-dom'
import { FaArrowRight } from 'react-icons/fa'
import { latestProducts } from '../../services/productService'
import ProductCard from '../common/ProductCard'
import './LatestProduct.css'

const LatestProduct = () => {
  return (
    <section className="latest container">
      <div className="latest-header">
        <h2>Latest Products</h2>
        <Link to="/shop" className="latest-viewall">
          View all <FaArrowRight />
        </Link>
      </div>

      <div className="latest-grid">
        {latestProducts.map((product) => (
          <ProductCard product={product} key={product.id} />
        ))}
      </div>
    </section>
  )
}

export default LatestProduct
