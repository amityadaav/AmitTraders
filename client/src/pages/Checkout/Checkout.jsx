// import { useState } from 'react'
// import { useSelector, useDispatch } from 'react-redux'
// import { useNavigate } from 'react-router-dom'
// import { FaArrowLeft, FaLock, FaCheckCircle } from 'react-icons/fa'
// import { clearCart } from '../../redux/slices/cartSlice'
// import './Checkout.css'

// const initialForm = {
//   fullName: '',
//   email: '',
//   phone: '',
//   address: '',
//   city: '',
//   state: '',
//   zip: '',
//   country: 'India',
//   cardName: '',
//   cardNumber: '',
//   expiry: '',
//   cvv: '',
// }

// const Checkout = () => {
//   const items = useSelector((state) => state.cart.items)
//   const dispatch = useDispatch()
//   const navigate = useNavigate()

//   const [form, setForm] = useState(initialForm)
//   const [errors, setErrors] = useState({})
//   const [placing, setPlacing] = useState(false)
//   const [placed, setPlaced] = useState(false)

//   const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
//   const shipping = subtotal >= 100 ? 0 : 9.99
//   const total = subtotal + shipping

//   const handleChange = (e) => {
//     const { name, value } = e.target
//     setForm((f) => ({ ...f, [name]: value }))
//     setErrors((er) => ({ ...er, [name]: '' }))
//   }

//   const validate = () => {
//     const err = {}
//     if (!form.fullName.trim()) err.fullName = 'Required'
//     if (!form.email.trim()) err.email = 'Required'
//     else if (!/\S+@\S+\.\S+/.test(form.email)) err.email = 'Invalid email'
//     if (!form.phone.trim()) err.phone = 'Required'
//     if (!form.address.trim()) err.address = 'Required'
//     if (!form.city.trim()) err.city = 'Required'
//     if (!form.state.trim()) err.state = 'Required'
//     if (!form.zip.trim()) err.zip = 'Required'
//     if (!form.cardName.trim()) err.cardName = 'Required'
//     if (!/^\d{16}$/.test(form.cardNumber.replace(/\s/g, ''))) err.cardNumber = 'Enter 16 digits'
//     if (!/^\d{2}\/\d{2}$/.test(form.expiry)) err.expiry = 'MM/YY'
//     if (!/^\d{3,4}$/.test(form.cvv)) err.cvv = '3-4 digits'
//     return err
//   }

//   const handlePlaceOrder = (e) => {
//     e.preventDefault()
//     const err = validate()
//     setErrors(err)
//     if (Object.keys(err).length > 0) return

//     setPlacing(true)
//     setTimeout(() => {
//       setPlacing(false)
//       setPlaced(true)
//       dispatch(clearCart())
//     }, 1200)
//   }

//   if (placed) {
//     return (
//       <main className="checkout-page">
//         <section className="checkout-hero">
//           <div className="container checkout-hero-inner">
//             <span className="checkout-eyebrow">ORDER CONFIRMED</span>
//             <h1>You're All Set</h1>
//           </div>
//         </section>
//         <section className="container">
//           <div className="checkout-success">
//             <FaCheckCircle className="checkout-success-icon" />
//             <h3>Order placed!</h3>
//             <p>Thanks{form.fullName ? `, ${form.fullName.split(' ')[0]}` : ''} — your order is on its way.</p>
//             <button onClick={() => navigate('/')}>Back to Home</button>
//           </div>
//         </section>
//       </main>
//     )
//   }

//   if (items.length === 0) {
//     return (
//       <main className="checkout-page">
//         <section className="checkout-hero">
//           <div className="container checkout-hero-inner">
//             <span className="checkout-eyebrow">CHECKOUT</span>
//             <h1>Your Cart is Empty</h1>
//           </div>
//         </section>
//         <section className="container">
//           <div className="checkout-success">
//             <p>Add a few items before checking out.</p>
//             <button onClick={() => navigate('/')}>Continue Shopping</button>
//           </div>
//         </section>
//       </main>
//     )
//   }

//   return (
//     <main className="checkout-page">
//       {/* ── Hero ── */}
//       <section className="checkout-hero">
//         <div className="container checkout-hero-inner">
//           <span className="checkout-eyebrow">SECURE CHECKOUT</span>
//           <h1>Almost There</h1>
//           <p>Fill in your shipping and payment details to complete your order.</p>
//         </div>
//       </section>

//       <section className="container">
//         <button className="checkout-back" onClick={() => navigate(-1)}>
//           <FaArrowLeft /> Back
//         </button>

//         <form className="checkout-form-wrap" onSubmit={handlePlaceOrder}>
//           {/* Left: forms */}
//           <div className="checkout-forms">
//             {/* Shipping */}
//             <section className="checkout-card">
//               <h2>Shipping Details</h2>

//               <div className="checkout-grid">
//                 <div className="checkout-field full">
//                   <label>Full Name</label>
//                   <input name="fullName" value={form.fullName} onChange={handleChange} placeholder="John Doe" />
//                   {errors.fullName && <span className="checkout-error">{errors.fullName}</span>}
//                 </div>

//                 <div className="checkout-field">
//                   <label>Email</label>
//                   <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="john@example.com" />
//                   {errors.email && <span className="checkout-error">{errors.email}</span>}
//                 </div>

//                 <div className="checkout-field">
//                   <label>Phone</label>
//                   <input name="phone" value={form.phone} onChange={handleChange} placeholder="+91 98765 43210" />
//                   {errors.phone && <span className="checkout-error">{errors.phone}</span>}
//                 </div>

//                 <div className="checkout-field full">
//                   <label>Address</label>
//                   <input name="address" value={form.address} onChange={handleChange} placeholder="Street address" />
//                   {errors.address && <span className="checkout-error">{errors.address}</span>}
//                 </div>

//                 <div className="checkout-field">
//                   <label>City</label>
//                   <input name="city" value={form.city} onChange={handleChange} />
//                   {errors.city && <span className="checkout-error">{errors.city}</span>}
//                 </div>

//                 <div className="checkout-field">
//                   <label>State</label>
//                   <input name="state" value={form.state} onChange={handleChange} />
//                   {errors.state && <span className="checkout-error">{errors.state}</span>}
//                 </div>

//                 <div className="checkout-field">
//                   <label>ZIP / Postal Code</label>
//                   <input name="zip" value={form.zip} onChange={handleChange} />
//                   {errors.zip && <span className="checkout-error">{errors.zip}</span>}
//                 </div>

//                 <div className="checkout-field">
//                   <label>Country</label>
//                   <select name="country" value={form.country} onChange={handleChange}>
//                     <option>India</option>
//                     <option>United States</option>
//                     <option>United Kingdom</option>
//                     <option>Canada</option>
//                     <option>Australia</option>
//                   </select>
//                 </div>
//               </div>
//             </section>

//             {/* Payment */}
//             <section className="checkout-card">
//               <h2>Payment</h2>

//               <div className="checkout-grid">
//                 <div className="checkout-field full">
//                   <label>Name on Card</label>
//                   <input name="cardName" value={form.cardName} onChange={handleChange} placeholder="John Doe" />
//                   {errors.cardName && <span className="checkout-error">{errors.cardName}</span>}
//                 </div>

//                 <div className="checkout-field full">
//                   <label>Card Number</label>
//                   <input
//                     name="cardNumber"
//                     value={form.cardNumber}
//                     onChange={handleChange}
//                     placeholder="1234 5678 9012 3456"
//                     maxLength={19}
//                   />
//                   {errors.cardNumber && <span className="checkout-error">{errors.cardNumber}</span>}
//                 </div>

//                 <div className="checkout-field">
//                   <label>Expiry</label>
//                   <input name="expiry" value={form.expiry} onChange={handleChange} placeholder="MM/YY" maxLength={5} />
//                   {errors.expiry && <span className="checkout-error">{errors.expiry}</span>}
//                 </div>

//                 <div className="checkout-field">
//                   <label>CVV</label>
//                   <input name="cvv" value={form.cvv} onChange={handleChange} placeholder="123" maxLength={4} />
//                   {errors.cvv && <span className="checkout-error">{errors.cvv}</span>}
//                 </div>
//               </div>

//               <p className="checkout-secure">
//                 <FaLock /> Your payment information is encrypted and secure.
//               </p>
//             </section>
//           </div>

//           {/* Right: order summary */}
//           <div className="checkout-summary">
//             <h2>Order Summary</h2>

//             <div className="checkout-summary-items">
//               {items.map((item) => (
//                 <div className="checkout-summary-item" key={item.id}>
//                   <img src={item.image} alt={item.name} />
//                   <div className="checkout-summary-item-info">
//                     <p>{item.name}</p>
//                     <span>Qty {item.quantity}</span>
//                   </div>
//                   <span className="checkout-summary-item-price">
//                     ${(item.price * item.quantity).toFixed(2)}
//                   </span>
//                 </div>
//               ))}
//             </div>

//             <div className="checkout-summary-divider" />

//             <div className="checkout-summary-row">
//               <span>Subtotal</span>
//               <span>${subtotal.toFixed(2)}</span>
//             </div>
//             <div className="checkout-summary-row">
//               <span>Shipping</span>
//               <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
//             </div>

//             <div className="checkout-summary-divider" />

//             <div className="checkout-summary-row checkout-summary-total">
//               <span>Total</span>
//               <span>${total.toFixed(2)}</span>
//             </div>

//             <button type="submit" className="checkout-place-btn" disabled={placing}>
//               {placing ? 'Placing order…' : `Place Order — $${total.toFixed(2)}`}
//             </button>
//           </div>
//         </form>
//       </section>
//     </main>
//   )
// }

// export default Checkout
import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { FaArrowLeft, FaMoneyBillWave, FaCheckCircle, FaWhatsapp } from 'react-icons/fa'
import { clearCart } from '../../redux/slices/cartSlice'
import './Checkout.css'

// TODO: replace with the store/seller's WhatsApp number
// Format: country code + number, no "+", no spaces, no dashes
// Example for India: '91' + '9876543210' = '919876543210'
const SELLER_WHATSAPP_NUMBER = '919905906689'

const initialForm = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  state: '',
  zip: '',
  country: 'India',
}

const Checkout = () => {
  const items = useSelector((state) => state.cart.items)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [placing, setPlacing] = useState(false)
  const [placed, setPlaced] = useState(false)
  const [orderId, setOrderId] = useState('')

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shipping = subtotal >= 100 ? 0 : 9.99
  const total = subtotal + shipping

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    setErrors((er) => ({ ...er, [name]: '' }))
  }

  const validate = () => {
    const err = {}
    if (!form.fullName.trim()) err.fullName = 'Required'
    if (!form.email.trim()) err.email = 'Required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) err.email = 'Invalid email'
    if (!form.phone.trim()) err.phone = 'Required'
    else if (!/^\+?[\d\s-]{7,15}$/.test(form.phone.trim())) err.phone = 'Invalid phone'
    if (!form.address.trim()) err.address = 'Required'
    if (!form.city.trim()) err.city = 'Required'
    if (!form.state.trim()) err.state = 'Required'
    if (!form.zip.trim()) err.zip = 'Required'
    return err
  }

  // Builds a nicely formatted WhatsApp message with the full order + buyer details
  const buildWhatsAppMessage = (id) => {
    const lines = []
    lines.push(`*New Order — ${id}*`)
    lines.push(`Payment: Cash on Delivery`)
    lines.push('')
    lines.push('*Items:*')
    items.forEach((item) => {
      lines.push(`• ${item.name} x${item.quantity} — $${(item.price * item.quantity).toFixed(2)}`)
    })
    lines.push('')
    lines.push(`Subtotal: $${subtotal.toFixed(2)}`)
    lines.push(`Shipping: ${shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}`)
    lines.push(`*Total (Collect on Delivery): $${total.toFixed(2)}*`)
    lines.push('')
    lines.push('*Buyer Details:*')
    lines.push(`Name: ${form.fullName}`)
    lines.push(`Email: ${form.email}`)
    lines.push(`Phone: ${form.phone}`)
    lines.push(`Address: ${form.address}`)
    lines.push(`City: ${form.city}`)
    lines.push(`State: ${form.state}`)
    lines.push(`ZIP: ${form.zip}`)
    lines.push(`Country: ${form.country}`)
    return lines.join('\n')
  }

  const sendOrderToWhatsApp = (id) => {
    const message = buildWhatsAppMessage(id)
    const url = `https://wa.me/${SELLER_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const handlePlaceOrder = (e) => {
    e.preventDefault()
    const err = validate()
    setErrors(err)
    if (Object.keys(err).length > 0) return

    setPlacing(true)
    setTimeout(() => {
      const id = `ORD-${Date.now().toString().slice(-8)}`
      setOrderId(id)
      setPlacing(false)
      setPlaced(true)
      sendOrderToWhatsApp(id)
      dispatch(clearCart())
    }, 1200)
  }

  if (placed) {
    return (
      <main className="checkout-page">
        <section className="checkout-hero">
          <div className="container checkout-hero-inner">
            <span className="checkout-eyebrow">ORDER CONFIRMED</span>
            <h1>You're All Set</h1>
          </div>
        </section>
        <section className="container">
          <div className="checkout-success">
            <FaCheckCircle className="checkout-success-icon" />
            <h3>Order placed!</h3>
            <p>Thanks{form.fullName ? `, ${form.fullName.split(' ')[0]}` : ''} — your order {orderId} will be delivered soon. Pay cash on delivery.</p>
            <p>
              If WhatsApp didn't open automatically, tap below to send your order details.
            </p>
            <button
              type="button"
              className="checkout-whatsapp-btn"
              onClick={() => sendOrderToWhatsApp(orderId)}
            >
              <FaWhatsapp /> Resend via WhatsApp
            </button>
            <button onClick={() => navigate('/')}>Back to Home</button>
          </div>
        </section>
      </main>
    )
  }

  if (items.length === 0) {
    return (
      <main className="checkout-page">
        <section className="checkout-hero">
          <div className="container checkout-hero-inner">
            <span className="checkout-eyebrow">CHECKOUT</span>
            <h1>Your Cart is Empty</h1>
          </div>
        </section>
        <section className="container">
          <div className="checkout-success">
            <p>Add a few items before checking out.</p>
            <button onClick={() => navigate('/')}>Continue Shopping</button>
          </div>
        </section>
      </main>
    )
  }

  return (
    <main className="checkout-page">
      {/* ── Hero ── */}
      <section className="checkout-hero">
        <div className="container checkout-hero-inner">
          <span className="checkout-eyebrow">SECURE CHECKOUT</span>
          <h1>Almost There</h1>
          <p>Fill in your shipping details to complete your order. Pay cash on delivery.</p>
        </div>
      </section>

      <section className="container">
        <button className="checkout-back" onClick={() => navigate(-1)}>
          <FaArrowLeft /> Back
        </button>

        <form className="checkout-form-wrap" onSubmit={handlePlaceOrder}>
          {/* Left: forms */}
          <div className="checkout-forms">
            {/* Shipping */}
            <section className="checkout-card">
              <h2>Shipping Details</h2>

              <div className="checkout-grid">
                <div className="checkout-field full">
                  <label>Full Name</label>
                  <input name="fullName" value={form.fullName} onChange={handleChange} placeholder="John Doe" />
                  {errors.fullName && <span className="checkout-error">{errors.fullName}</span>}
                </div>

                <div className="checkout-field">
                  <label>Email</label>
                  <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="john@example.com" />
                  {errors.email && <span className="checkout-error">{errors.email}</span>}
                </div>

                <div className="checkout-field">
                  <label>Phone</label>
                  <input name="phone" value={form.phone} onChange={handleChange} placeholder="+91 98765 43210" />
                  {errors.phone && <span className="checkout-error">{errors.phone}</span>}
                </div>

                <div className="checkout-field full">
                  <label>Address</label>
                  <input name="address" value={form.address} onChange={handleChange} placeholder="Street address" />
                  {errors.address && <span className="checkout-error">{errors.address}</span>}
                </div>

                <div className="checkout-field">
                  <label>City</label>
                  <input name="city" value={form.city} onChange={handleChange} />
                  {errors.city && <span className="checkout-error">{errors.city}</span>}
                </div>

                <div className="checkout-field">
                  <label>State</label>
                  <input name="state" value={form.state} onChange={handleChange} />
                  {errors.state && <span className="checkout-error">{errors.state}</span>}
                </div>

                <div className="checkout-field">
                  <label>ZIP / Postal Code</label>
                  <input name="zip" value={form.zip} onChange={handleChange} />
                  {errors.zip && <span className="checkout-error">{errors.zip}</span>}
                </div>

                <div className="checkout-field">
                  <label>Country</label>
                  <select name="country" value={form.country} onChange={handleChange}>
                    <option>India</option>
                    <option>United States</option>
                    <option>United Kingdom</option>
                    <option>Canada</option>
                    <option>Australia</option>
                  </select>
                </div>
              </div>
            </section>

            {/* Payment */}
            <section className="checkout-card">
              <h2>Payment</h2>

              <div className="checkout-cod-box">
                <FaMoneyBillWave className="checkout-cod-icon" />
                <div>
                  <p className="checkout-cod-title">Cash on Delivery</p>
                  <p className="checkout-cod-desc">Pay in cash when your order arrives. No card details needed.</p>
                </div>
              </div>

              <p className="checkout-secure">
                <FaWhatsapp /> Your order details will be sent to us via WhatsApp so we can confirm delivery.
              </p>
            </section>
          </div>

          {/* Right: order summary */}
          <div className="checkout-summary">
            <h2>Order Summary</h2>

            <div className="checkout-summary-items">
              {items.map((item) => (
                <div className="checkout-summary-item" key={item.id}>
                  <img src={item.image} alt={item.name} />
                  <div className="checkout-summary-item-info">
                    <p>{item.name}</p>
                    <span>Qty {item.quantity}</span>
                  </div>
                  <span className="checkout-summary-item-price">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="checkout-summary-divider" />

            <div className="checkout-summary-row">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="checkout-summary-row">
              <span>Shipping</span>
              <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
            </div>

            <div className="checkout-summary-divider" />

            <div className="checkout-summary-row checkout-summary-total">
              <span>Total (Cash on Delivery)</span>
              <span>${total.toFixed(2)}</span>
            </div>

            <button type="submit" className="checkout-place-btn" disabled={placing}>
              {placing ? 'Placing order…' : `Place Order (COD) — $${total.toFixed(2)}`}
            </button>
          </div>
        </form>
      </section>
    </main>
  )
}

export default Checkout