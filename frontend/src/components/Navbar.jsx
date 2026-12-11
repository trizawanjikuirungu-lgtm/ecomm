import { Link } from 'react-router-dom'

export default function Navbar({ user, cartCount, onLogout }) {
  return (
    <nav className="navbar">
      <Link to="/" className="brand">Campus Shop</Link>
      <div className="links">
        <Link to="/">Products</Link>
        <Link to="/cart">Cart ({cartCount})</Link>
        {user ? (
          <>
            <Link to="/orders">My Orders</Link>
            <span>Hi, {user}</span>
            <button className="link-button" onClick={onLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  )
}
