import { Link } from 'react-router-dom';

export default function Navbar({ user, onLogout }) {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">Finance Simulator</Link>
      <div className="nav-links">
        {user?.role === 'admin' && <Link to="/admin">Admin</Link>}
        {user?.role === 'trader' && <Link to="/trader">Trader</Link>}
        <Link to="/viewer">Market</Link>
        {user ? (
          <button onClick={onLogout} className="logout">Logout</button>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </div>
    </nav>
  );
}
