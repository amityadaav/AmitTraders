import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { FaArrowLeft, FaLock, FaCheck } from 'react-icons/fa'
import { clearCart } from '../../redux/slices/cartSlice'
import './Checkout.css'

const STEPS = ['Shipping', 'Payment', 'Confirm']

const Checkout = () => {
  const items    = useSelector((state) => state.cart.items)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const [step, setStep] = useState(0)
  const [placed, setPlaced] = useState(false)

  const [shipping, setShipping] = useState({
    firstName: '', lastName: '', email: '',
    phone: '', address: '', city: '',
    state: '', zip: '', country: 'US',
  })

  const [payment, setPayment] = useState({
    cardName: '', cardNumber: '', expiry: '', cvv: '',
  })

  const [errors, setErrors] = useState({})

  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0)
  const shippingCost = subtotal >= 100 ? 0 : 9.99
  const total = subtotal + shippingCost

  const updateShipping = (e) =>
    setShipping((p) => ({ ...p, [e.target.name]: e.target.value }))

  const updatePayment = (e) => {
    let { name, value } = e.target
    if (name === 'cardNumber')
      value = value.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim()
    if (name === 'expiry')
      value = value.replace(/\D/g, '').slice(0, 4).replace(/(.{2})/, '$1/')
    if (name === 'cvv')
      value = value.replace(/\D/g, '').slice(0, 4)
    setPayment((p) => ({ ...p, [name]: value }))
  }

  const validateShipping = () => {
    const e = {}
    if (!shipping.firstName.trim()) e.firstName = 'Required'
    if (!shipping.lastName.trim())  e.lastName  = 'Required'
    if (!shipping.email.trim() || !/\S+@\S+\.\S+/.test(shipping.email))
      e.email = 'Valid email required'
    if (!shipping.address.trim()) e.address = 'Required'
    if (!shipping.city.trim())    e.city    = 'Required'
    if (!shipping.zip.trim())     e.zip     = 'Required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const validatePayment = () => {
    const e = {}
    if (!payment.cardName.trim())                        e.cardName   = 'Required'
    if (payment.cardNumber.replace(/\s/g, '').length < 16) e.cardNumber = 'Enter 16-digit card number'
    if (payment.expiry.length < 5)                        e.expiry    = 'Enter MM/YY'
    if (payment.cvv.length < 3)                           e.cvv       = 'Enter CVV'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleNext = () => {
    setErrors({})
    if (step === 0 && !validateShipping()) return
    if (step === 1 && !validatePayment())  return
    if (step === 2) {
      dispatch(clearCart())
      setPlaced(true)
      return
    }
    setStep((s) => s + 1)
  }

  if (items.length === 0 && !placed) {
    return (
      <div className="checkout-empty">
        <p>Your cart is empty.</p>
        <button onClick={() => navigate('/')}>Shop now</button>
      </div>
    )
  }

  if (placed) {
    return (
      <div className="checkout-success">
        <div className="checkout-success-icon"><FaCheck /></div>
        <h2>Order placed!</h2>
        <p>Thanks, {shipping.firstName}! You'll get a confirmation at <strong>{shipping.email}</strong>.</p>
        <button onClick={() => navigate('/')}>Back to home</button>
      </div>
    )
  }

  return (
    <div className="checkout-page container">
      {/* Header */}
      <div className="checkout-header">
        <button className="checkout-back" onClick={() => step === 0 ? navigate('/cart') : setStep(s => s - 1)}>
          <FaArrowLeft /> {step === 0 ? 'Back to cart' : 'Back'}
        </button>
        <h1>Checkout</h1>
      </div>

      {/* Steps */}
      <div className="checkout-steps">
        {STEPS.map((s, i) => (
          <div key={s} className={`checkout-step ${i === step ? 'active' : ''} ${i < step ? 'done' : ''}`}>
            <div className="checkout-step-num">
              {i < step ? <FaCheck /> : i + 1}
            </div>
            <span>{s}</span>
          </div>
        ))}
      </div>

      <div className="checkout-body">
        {/* ── Form panel ── */}
        <div className="checkout-form-panel">

          {/* Step 0: Shipping */}
          {step === 0 && (
            <div className="checkout-section">
              <h2>Shipping details</h2>
              <div className="checkout-row">
                <div className="checkout-field">
                  <label>First name</label>
                  <input name="firstName" value={shipping.firstName} onChange={updateShipping} placeholder="Jane" />
                  {errors.firstName && <span className="checkout-error">{errors.firstName}</span>}
                </div>
                <div className="checkout-field">
                  <label>Last name</label>
                  <input name="lastName" value={shipping.lastName} onChange={updateShipping} placeholder="Doe" />
                  {errors.lastName && <span className="checkout-error">{errors.lastName}</span>}
                </div>
              </div>
              <div className="checkout-row">
                <div className="checkout-field">
                  <label>Email</label>
                  <input name="email" type="email" value={shipping.email} onChange={updateShipping} placeholder="jane@example.com" />
                  {errors.email && <span className="checkout-error">{errors.email}</span>}
                </div>
                <div className="checkout-field">
                  <label>Phone <span className="checkout-optional">(optional)</span></label>
                  <input name="phone" type="tel" value={shipping.phone} onChange={updateShipping} placeholder="+1 555 000 0000" />
                </div>
              </div>
              <div className="checkout-field checkout-field-full">
                <label>Address</label>
                <input name="address" value={shipping.address} onChange={updateShipping} placeholder="123 Main St" />
                {errors.address && <span className="checkout-error">{errors.address}</span>}
              </div>
              <div className="checkout-row checkout-row-3">
                <div className="checkout-field">
                  <label>City</label>
                  <input name="city" value={shipping.city} onChange={updateShipping} placeholder="New York" />
                  {errors.city && <span className="checkout-error">{errors.city}</span>}
                </div>
                <div className="checkout-field">
                  <label>State</label>
                  <input name="state" value={shipping.state} onChange={updateShipping} placeholder="NY" />
                </div>
                <div className="checkout-field">
                  <label>ZIP</label>
                  <input name="zip" value={shipping.zip} onChange={updateShipping} placeholder="10001" />
                  {errors.zip && <span className="checkout-error">{errors.zip}</span>}
                </div>
              </div>
              <div className="checkout-field checkout-field-half">
                <label>Country</label>
                <select name="country" value={shipping.country} onChange={updateShipping}>
                  <option value="US">United States</option>
                  <option value="UK">United Kingdom</option>
                  <option value="CA">Canada</option>
                  <option value="AU">Australia</option>
                  <option value="IN">India</option>
                </select>
              </div>
            </div>
          )}

          {/* Step 1: Payment */}
          {step === 1 && (
            <div className="checkout-section">
              <h2>Payment details</h2>
              <div className="checkout-secure-note">
                <FaLock /> Your payment is encrypted and secure
              </div>
              <div className="checkout-field checkout-field-full">
                <label>Name on card</label>
                <input name="cardName" value={payment.cardName} onChange={updatePayment} placeholder="Jane Doe" />
                {errors.cardName && <span className="checkout-error">{errors.cardName}</span>}
              </div>
              <div className="checkout-field checkout-field-full">
                <label>Card number</label>
                <input name="cardNumber" value={payment.cardNumber} onChange={updatePayment} placeholder="1234 5678 9012 3456" maxLength={19} />
                {errors.cardNumber && <span className="checkout-error">{errors.cardNumber}</span>}
              </div>
              <div className="checkout-row">
                <div className="checkout-field">
                  <label>Expiry</label>
                  <input name="expiry" value={payment.expiry} onChange={updatePayment} placeholder="MM/YY" maxLength={5} />
                  {errors.expiry && <span className="checkout-error">{errors.expiry}</span>}
                </div>
                <div className="checkout-field">
                  <label>CVV</label>
                  <input name="cvv" value={payment.cvv} onChange={updatePayment} placeholder="123" maxLength={4} />
                  {errors.cvv && <span className="checkout-error">{errors.cvv}</span>}
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Confirm */}
          {step === 2 && (
            <div className="checkout-section">
              <h2>Review your order</h2>
              <div className="checkout-confirm-block">
                <h3>Shipping to</h3>
                <p>{shipping.firstName} {shipping.lastName}</p>
                <p>{shipping.address}, {shipping.city} {shipping.zip}</p>
                <p>{shipping.email}</p>
              </div>
              <div className="checkout-confirm-block">
                <h3>Payment</h3>
                <p>Card ending in {payment.cardNumber.slice(-4)}</p>
              </div>
              <div className="checkout-confirm-items">
                <h3>Items ({items.length})</h3>
                {items.map((item) => (
                  <div className="checkout-confirm-item" key={item.id}>
                    <img src={item.image} alt={item.name} />
                    <span className="checkout-confirm-name">{item.name}</span>
                    <span className="checkout-confirm-qty">× {item.quantity}</span>
                    <span className="checkout-confirm-price">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <button className="checkout-next-btn" onClick={handleNext}>
            {step === 2 ? 'Place Order' : 'Continue'}
          </button>
        </div>

        {/* ── Order summary ── */}
        <div className="checkout-summary">
          <h2>Order summary</h2>
          <div className="checkout-summary-items">
            {items.map((item) => (
              <div className="checkout-summary-item" key={item.id}>
                <div className="checkout-summary-img-wrap">
                  <img src={item.image} alt={item.name} />
                  <span className="checkout-summary-qty">{item.quantity}</span>
                </div>
                <span className="checkout-summary-name">{item.name}</span>
                <span className="checkout-summary-price">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="checkout-summary-rows">
            <div className="checkout-summary-row">
              <span>Subtotal</span><span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="checkout-summary-row">
              <span>Shipping</span>
              <span className={shippingCost === 0 ? 'checkout-free' : ''}>
                {shippingCost === 0 ? 'Free' : `$${shippingCost.toFixed(2)}`}
              </span>
            </div>
            <div className="checkout-summary-divider" />
            <div className="checkout-summary-row checkout-summary-total">
              <span>Total</span><span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Checkout