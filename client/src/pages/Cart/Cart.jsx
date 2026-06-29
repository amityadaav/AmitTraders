import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { FaMinus, FaPlus, FaTimes, FaShoppingBag, FaArrowLeft } from 'react-icons/fa'
import { removeFromCart, updateQuantity } from '../../redux/slices/cartSlice'
import './Cart.css'

const Cart = () => {
  const items = useSelector((state) => state.cart.items)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shipping = subtotal >= 100 ? 0 : 9.99
  const total = subtotal + shipping

  const handleDecrease = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))
    }
  }

  const handleIncrease = (item) => {
    dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))
  }

  const handleQtyInput = (item, value) => {
    const qty = parseInt(value, 10)
    if (!Number.isNaN(qty) && qty >= 1) {
      dispatch(updateQuantity({ id: item.id, quantity: qty }))
    }
  }

  if (items.length === 0) {
    return (
      <div className="cart-empty-page">
        <div className="cart-empty-icon">
          <FaShoppingBag />
        </div>
        <h2>Your cart is empty</h2>
        <p>Looks like you haven't added anything yet.</p>
        <button className="cart-empty-btn" onClick={() => navigate('/')}>
          Continue Shopping
        </button>
      </div>
    )
  }

  return (
    <div className="cart-page container">
      {/* Header */}
      <div className="cart-page-header">
        <button className="cart-page-back" onClick={() => navigate(-1)}>
          <FaArrowLeft /> Back
        </button>
        <h1>Your Cart</h1>
        <span className="cart-page-count">{items.length} item{items.length !== 1 ? 's' : ''}</span>
      </div>

      <div className="cart-page-body">
        {/* Items list */}
        <div className="cart-page-items">
          {items.map((item) => (
            <div className="cart-page-item" key={item.id}>
              {/* Image */}
              <div className="cart-page-item-img-wrap">
                <img src={item.image} alt={item.name} />
              </div>

              {/* Info */}
              <div className="cart-page-item-info">
                <p className="cart-page-item-name">{item.name}</p>
                <p className="cart-page-item-unit">${item.price.toFixed(2)} each</p>

                {/* Stepper */}
                <div className="cart-page-stepper">
                  <button onClick={() => handleDecrease(item)}><FaMinus /></button>
                  <input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) => handleQtyInput(item, e.target.value)}
                  />
                  <button onClick={() => handleIncrease(item)}><FaPlus /></button>
                </div>
              </div>

              {/* Price + remove */}
              <div className="cart-page-item-right">
                <button
                  className="cart-page-item-remove"
                  onClick={() => dispatch(removeFromCart(item.id))}
                  aria-label="Remove item"
                >
                  <FaTimes />
                </button>
                <p className="cart-page-item-price">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Order summary */}
        <div className="cart-page-summary">
          <h2>Order Summary</h2>

          <div className="cart-summary-rows">
            <div className="cart-summary-row">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="cart-summary-row">
              <span>Shipping</span>
              <span className={shipping === 0 ? 'cart-free' : ''}>
                {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
              </span>
            </div>
            {shipping > 0 && (
              <p className="cart-free-hint">
                Add ${(100 - subtotal).toFixed(2)} more for free shipping
              </p>
            )}
            <div className="cart-summary-divider" />
            <div className="cart-summary-row cart-summary-total">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>

          {/* Actions */}
          <button
            className="cart-buy-now-btn"
            onClick={() => navigate('/checkout')}
          >
            Buy Now
          </button>

          <button
            className="cart-continue-btn"
            onClick={() => navigate('/')}
          >
            Continue Shopping
          </button>

          {/* Trust badges */}
          <div className="cart-trust">
            <span>🔒 Secure checkout</span>
            <span>🚚 Free returns</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart