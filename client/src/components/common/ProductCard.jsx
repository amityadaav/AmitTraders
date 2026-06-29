import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { FaStar } from 'react-icons/fa'
import { addToCart } from '../../redux/slices/cartSlice'
import { useCartUI } from '../../context/CartUIContext'
import './ProductCard.css'

const ProductCard = ({ product }) => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { openCart } = useCartUI()

  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()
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

  const goToProduct = () => {
    navigate(`/product/${product.id}`)
  }

  // Calculate a fake MRP (original price) — 15–25% above sale price
  const mrp = product.bulkPrice
    ? Math.round(product.price * 1.18)
    : null

  return (
    <div
      className="product-card"
      onClick={goToProduct}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && goToProduct()}
    >
      {/* Image */}
      <div
        className="product-card-image-wrap"
        style={{ backgroundColor: product.bg }}
      >
        <img src={product.image} alt={product.name} loading="lazy" />
        {product.badge && (
          <span className="product-card-badge">{product.badge}</span>
        )}
      </div>

      {/* Content */}
      <div className="product-card-content">
        <div className="product-card-top">
          <div style={{ minWidth: 0, flex: 1 }}>
            <h3 className="product-card-name">
              {product.name}
              {product.rating && (
                <span className="product-card-rating">
                  ({product.rating}
                  <FaStar />)
                </span>
              )}
            </h3>
          </div>

          <div>
            {/* MRP (crossed out) — visible on mobile */}
            {mrp && (
              <span className="product-card-mrp">₹{mrp}</span>
            )}
            <p className="product-card-price">${product.price}</p>
          </div>
        </div>

        {product.description && (
          <p className="product-card-desc">{product.description}</p>
        )}
        {product.bulkPrice && (
          <p className="product-card-bulk-hint">
            from ${product.bulkPrice}/pair in bulk
          </p>
        )}

        <button className="product-card-cart-btn" onClick={handleAddToCart}>
          Add to Cart
        </button>
      </div>
    </div>
  )
}

export default ProductCard