import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Login() {
  const { loginAsGuest } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const redirectTo = location.state?.from || '/checkout'

  function handleGuestLogin() {
    loginAsGuest()
    navigate(redirectTo, { replace: true })
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <h1>Sign in to check out</h1>
        <p>No account needed on the shop floor — continue as a guest.</p>
        <button className="btn btn--accent btn--block" onClick={handleGuestLogin}>
          Login as guest
        </button>
        <p className="login-note">Mock auth — session lives only in memory.</p>
      </div>
    </div>
  )
}
