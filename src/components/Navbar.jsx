import { NavLink, useNavigate } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import { useCart } from '../context/CartContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'

export default function Navbar() {
  const { totalItems } = useCart()
  const { isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()

  const [pulse, setPulse] = useState(false)
  const firstRender = useRef(true)
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    setPulse(true)
    const t = setTimeout(() => setPulse(false), 300)
    return () => clearTimeout(t)
  }, [totalItems])

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <NavLink to="/" className="navbar__logo">
          <span className="navbar__logo-mark" />
          CRATE
        </NavLink>

        <nav className="navbar__links">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              'navbar__link' + (isActive ? ' navbar__link--active' : '')
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/shop"
            className={({ isActive }) =>
              'navbar__link' + (isActive ? ' navbar__link--active' : '')
            }
          >
            Shop
          </NavLink>

          <NavLink to="/cart" className="navbar__cart" aria-label="View cart">
            🛒
            <span
              className={
                'navbar__cart-badge' + (pulse ? ' navbar__cart-badge--pulse' : '')
              }
            >
              {totalItems}
            </span>
          </NavLink>

          {isAuthenticated ? (
            <button
              className="navbar__logout"
              onClick={() => {
                logout()
                navigate('/')
              }}
            >
              Logout
            </button>
          ) : (
            <NavLink to="/login" className="navbar__logout">
              Login
            </NavLink>
          )}
        </nav>
      </div>
    </header>
  )
}
