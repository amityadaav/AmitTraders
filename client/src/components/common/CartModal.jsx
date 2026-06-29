
import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { FaTimes, FaMinus, FaPlus } from 'react-icons/fa'
import { useCartUI } from '../../context/CartUIContext'
import { removeFromCart, updateQuantity } from '../../redux/slices/cartSlice'
import './CartModal.css'

const CartModal = () => {
  const { isCartOpen, closeCart } = useCartUI()
  const items = useSelector((state) => state.cart.items)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }

    return () => {
      document.body.style.overflow = ''
    }
  }, [isCartOpen])

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        closeCart()
      }
    }

    if (isCartOpen) {
      document.addEventListener('keydown', handleKey)
    }

    return () => {
      document.removeEventListener('keydown', handleKey)
    }
  }, [isCartOpen, closeCart])

  if (!isCartOpen) return null

  const handleDecrease = (item) => {
    if (item.quantity > 1) {
      dispatch(
        updateQuantity({
          id: item.id,
          quantity: item.quantity - 1,
        })
      )
    }
  }

  const handleIncrease = (item) => {
    dispatch(
      updateQuantity({
        id: item.id,
        quantity: item.quantity + 1,
      })
    )
  }

  const handleQtyInput = (item, value) => {
    const qty = parseInt(value, 10)

    if (!Number.isNaN(qty) && qty >= 1) {
      dispatch(
        updateQuantity({
          id: item.id,
          quantity: qty,
        })
      )
    }
  }

  const goTo = (path) => {
    closeCart()
    navigate(path)
  }

  return (
    <div className="cart-modal-overlay" onClick={closeCart}>
      <div
        className="cart-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="cart-modal-header">
          <h2>Cart</h2>

          <button
            className="cart-modal-close"
            onClick={closeCart}
          >
            <FaTimes />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="cart-modal-empty">
            <p>Your cart is empty.</p>

            <button
              className="cart-modal-empty-btn"
              onClick={() => goTo('/shop')}
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <div className="cart-modal-items">
              {items.map((item) => (
                <div
                  className="cart-modal-item"
                  key={item.id}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="cart-modal-item-img"
                  />

                  <div className="cart-modal-item-info">
                    <p className="cart-modal-item-name">
                      {item.name}
                    </p>

                    <div className="cart-modal-item-stepper">
                      <button
                        onClick={() =>
                          handleDecrease(item)
                        }
                      >
                        <FaMinus />
                      </button>

                      <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) =>
                          handleQtyInput(
                            item,
                            e.target.value
                          )
                        }
                      />

                      <button
                        onClick={() =>
                          handleIncrease(item)
                        }
                      >
                        <FaPlus />
                      </button>
                    </div>
                  </div>

                  <div className="cart-modal-item-right">
                    <button
                      className="cart-modal-item-remove"
                      onClick={() =>
                        dispatch(
                          removeFromCart(item.id)
                        )
                      }
                    >
                      <FaTimes />
                    </button>

                    <p className="cart-modal-item-price">
                      $
                      {(
                        item.price * item.quantity
                      ).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-modal-subtotal-row">
              <span>Subtotal:</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>

            <div className="cart-modal-actions">
              <button
                className="cart-modal-view-btn"
                onClick={() => goTo('/cart')}
              >
                View Cart
              </button>

              <button
                className="cart-modal-checkout-btn"
                onClick={() => goTo('/checkout')}
              >
                Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default CartModal

