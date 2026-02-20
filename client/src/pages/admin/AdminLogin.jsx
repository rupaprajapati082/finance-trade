import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../../services/authService';
import '../trader/TraderLogin.css';

export default function AdminLogin({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { user, token } = await authService.login(email, password);
      if (user?.role !== 'admin') {
        setError('This account is not an admin');
      } else {
        onLogin?.(user, token);
        navigate('/admin');
      }
    } catch (err) {
      setError('Invalid admin credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-form-section">
        <div className="form-wrapper">
          <div className="brand-logo">
            <div className="logo-icon">A</div>
            <span>AdminPanel</span>
          </div>
          <div className="form-header">
            <h2>Admin Login</h2>
            <p>Sign in to access the admin dashboard.</p>
          </div>
          {error && <div className="error-message">{error}</div>}
          <form onSubmit={handleLogin}>
            <div className="input-group">
              <label>Email Address</label>
              <div className="input-field">
                <span className="input-icon">✉️</span>
                <input
                  type="email"
                  placeholder="admin@market.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="input-group">
              <label>Password</label>
              <div className="input-field">
                <span className="input-icon">🔒</span>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>
            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? 'Signing in…' : 'Sign In to Admin'}
            </button>
          </form>
        </div>
      </div>
      <div className="login-visual-section">
        <div className="glass-card">
          <div className="card-header">
            <span>System Status</span>
            <span className="badge success">Operational</span>
          </div>
          <div className="balance-display">
            <span className="label">Active Users</span>
            <span className="amount">1,240</span>
          </div>
        </div>
        <div className="abstract-shape shape-1"></div>
        <div className="abstract-shape shape-2"></div>
      </div>
    </div>
  );
}
