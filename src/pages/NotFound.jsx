import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="container">
      <p className="state-note">
        Nothing on this shelf. <Link to="/">Back to home →</Link>
      </p>
    </div>
  )
}
