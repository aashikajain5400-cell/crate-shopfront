import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

const TAX_RATE = 0.05
const FREE_SHIPPING_THRESHOLD = 500
const SHIPPING_FLAT_RATE = 12

export default function Cart() {
  const { items, removeFromCart, updateQuantity, totalPrice } = useCart()
  const navigate = useNavigate()

  const tax = totalPrice * TAX_RATE
  const shippingFee = totalPrice === 0 || totalPrice >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FLAT_RATE
  const total = totalPrice + tax + shippingFee

  if (items.length === 0) {
    return (
      <div className="container cart-page">
        <h1>Shopping cart</h1>
        <p className="state-note">
          Your cart is empty. <Link to="/shop">Go find something →</Link>
        </p>
      </div>
    )
  }

  return (
    <div className="container cart-page">
      <h1>Shopping cart</h1>
      <div className="cart-page__layout">
        <div>
          {items.map((line) => (
            <div className="cart-item" key={line.id}>
              <img src={line.thumbnail} alt={line.title} />
              <div>
                <div className="cart-item__title">{line.title}</div>
                <div className="cart-item__brand">CRATE</div>
                <div className="cart-item__price">${line.price}</div>
              </div>
              <div className="qty-picker">
                <button onClick={() => updateQuantity(line.id, line.quantity - 1)}>−</button>
                <span>{line.quantity}</span>
                <button onClick={() => updateQuantity(line.id, line.quantity + 1)}>+</button>
              </div>
              <button className="cart-item__remove" onClick={() => removeFromCart(line.id)}>
                Remove
              </button>
            </div>
          ))}
        </div>

        <div className="summary-panel">
          <h2>Order Summary</h2>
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
          <button className="btn btn--accent btn--block" onClick={() => navigate('/checkout')}>
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  )
}
