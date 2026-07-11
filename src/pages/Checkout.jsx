import { Link } from 'react-router-dom'
import { useMemo, useState } from 'react'
import { useCart } from '../context/CartContext.jsx'

const TAX_RATE = 0.05
const FREE_SHIPPING_THRESHOLD = 500
const SHIPPING_FLAT_RATE = 12

export default function Checkout() {
  const { items, totalPrice, clearCart } = useCart()
  const [placed, setPlaced] = useState(false)
  const [shipping, setShipping] = useState({
    name: '',
    email: '',
    address: '',
    payment: 'Cash on Delivery',
  })

  function updateField(field) {
    return (e) => setShipping((prev) => ({ ...prev, [field]: e.target.value }))
  }

  const tax = totalPrice * TAX_RATE
  const shippingFee = totalPrice === 0 || totalPrice >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FLAT_RATE
  const total = totalPrice + tax + shippingFee

  const shippingComplete = useMemo(
    () => shipping.name.trim() && shipping.email.trim() && shipping.address.trim(),
    [shipping]
  )

  if (placed) {
    return (
      <div className="container checkout__confirm">
        <h1>Order placed</h1>
        <p className="state-note">
          Shipping to {shipping.address}. Thanks for shopping the floor.{' '}
          <Link to="/shop">Back to shop →</Link>
        </p>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="container checkout">
        <h1>Checkout</h1>
        <p className="state-note">
          Your cart is empty. <Link to="/shop">Go find something →</Link>
        </p>
      </div>
    )
  }

  return (
    <div className="container checkout">
      <h1>Checkout</h1>
      <div className="checkout__layout">
        <div className="ship-card">
          <h2>Shipping Details</h2>
          <div className="ship-field">
            <label>Name:</label>
            <input value={shipping.name} onChange={updateField('name')} placeholder="Guest User" />
          </div>
          <div className="ship-field">
            <label>Email:</label>
            <input value={shipping.email} onChange={updateField('email')} placeholder="guest@example.com" />
          </div>
          <div className="ship-field">
            <label>Address:</label>
            <input value={shipping.address} onChange={updateField('address')} placeholder="221B Baker Street" />
          </div>
          <div className="ship-field">
            <label>Payment:</label>
            <select value={shipping.payment} onChange={updateField('payment')}>
              <option>Cash on Delivery</option>
              <option>Card on Delivery</option>
              <option>UPI</option>
            </select>
          </div>
        </div>

        <div className="summary-panel">
          <h2>Order Summary</h2>
          {items.map((line) => (
            <div className="summary-panel__line summary-panel__line--item" key={line.id}>
              <span>{line.title}×{line.quantity}</span>
              <span>${(line.price * line.quantity).toFixed(2)}</span>
            </div>
          ))}
          <hr className="summary-panel__divider" />
          <div className="summary-panel__line">
            <span>Subtotal</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
          <div className="summary-panel__line">
            <span>Tax</span>
            <span>${tax.toFixed(2)}</span>
          </div>
          <div className="summary-panel__line">
            <span>Shipping</span>
            <span>{shippingFee === 0 ? 'FREE' : `$${shippingFee.toFixed(2)}`}</span>
          </div>
          <hr className="summary-panel__divider" />
          <div className="summary-panel__total">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <button
            className="btn btn--accent btn--block"
            disabled={!shippingComplete}
            onClick={() => {
              setPlaced(true)
              clearCart()
            }}
          >
            {shippingComplete ? 'Place Order' : 'Fill shipping details'}
          </button>
        </div>
      </div>
    </div>
  )
}
