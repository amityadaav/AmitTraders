import { useParams, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { FaStar, FaArrowLeft, FaShoppingCart } from 'react-icons/fa'
import { getProductById, getSuggestedProducts } from '../../services/productService'
import { addToCart } from '../../redux/slices/cartSlice'
import { useCartUI } from '../../context/CartUIContext'
import ProductCard from '../../components/common/ProductCard'
import './ProductPage.css'

const ProductPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { openCart } = useCartUI()

  const product = getProductById(id)
  const suggested = getSuggestedProducts(id, 4)

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: 1,
      }),
    )
    openCart()
  }

  if (!product) {
    return (
      <div className="pp-notfound">
        <p>Product not found.</p>
        <button onClick={() => navigate('/')}>Back to home</button>
      </div>
    )
  }

  const fullStars = Math.floor(product.rating ?? 0)
  const hasHalf = (product.rating ?? 0) - fullStars >= 0.5

  return (
    <div className="pp-page container">
      <button className="pp-back" onClick={() => navigate(-1)}>
        <FaArrowLeft /> Back
      </button>

      {/* ── Two-column layout ── */}
      <div className="pp-main">
        {/* Left: image */}
        <div className="pp-image-wrap" style={{ backgroundColor: product.bg || '#f5f5f5' }}>
          {product.badge && <span className="pp-badge">{product.badge}</span>}
          <img src={product.image} alt={product.name} />
        </div>

        {/* Right: details */}
        <div className="pp-details">
          <p className="pp-category">Footwear</p>
          <h1 className="pp-name">{product.name}</h1>

          {product.rating && (
            <div className="pp-rating">
              {[...Array(5)].map((_, i) => (
                <FaStar
                  key={i}
                  className={
                    i < fullStars
                      ? 'pp-star filled'
                      : i === fullStars && hasHalf
                        ? 'pp-star half'
                        : 'pp-star empty'
                  }
                />
              ))}
              <span className="pp-rating-label">{product.rating} / 5</span>
            </div>
          )}

          <div className="pp-pricing">
            <span className="pp-price">${product.price}</span>
            {product.bulkPrice && (
              <span className="pp-bulk">
                From <strong>${product.bulkPrice}/pair</strong> in bulk
              </span>
            )}
          </div>

          {product.description && (
            <p className="pp-desc">{product.description}</p>
          )}

          <div className="pp-actions">
            <button className="pp-cart-btn" onClick={handleAddToCart}>
              <FaShoppingCart /> Add to cart
            </button>
            <button className="pp-bulk-btn" onClick={() => navigate('/bulk-order')}>
              Buy in bulk
            </button>
          </div>

          <div className="pp-meta">
            <div className="pp-meta-item">
              <span className="pp-meta-label">SKU</span>
              <span>{product.id.toUpperCase()}</span>
            </div>
            <div className="pp-meta-item">
              <span className="pp-meta-label">Availability</span>
              <span className="pp-in-stock">In stock</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Suggested products ── */}
      {suggested.length > 0 && (
        <section className="pp-suggested">
          <h2>You might also like</h2>
          <div className="pp-suggested-grid">
            {suggested.map((p) => (
              <ProductCard product={p} key={p.id} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

export default ProductPage