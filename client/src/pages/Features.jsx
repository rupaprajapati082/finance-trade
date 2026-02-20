import { Link } from 'react-router-dom';
import './Home.css';

export default function Features() {
  return (
    <div className="home-landing">
      <header className="home-header">
        <div className="logo">
          <span className="logo-icon">TS</span>
          <span>TradeSquare</span>
        </div>
        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/features">Features</Link>
          <Link to="/pricing">Pricing</Link>
          <Link to="/faq">Answers</Link>
          <Link to="/reviews">About us</Link>
        </nav>
        <div className="header-actions">
          <Link to="/login">Login</Link>
          <Link to="/login" className="btn-get-started">Get started</Link>
        </div>
      </header>

      <section className="advantages">
        <h2>Advantages</h2>
        <div className="advantages-grid">
          <div className="advantage-card">
            <div className="advantage-icon">📋</div>
            <h3>Never Miss a Trade</h3>
            <p>24/7 Trading</p>
          </div>
          <div className="advantage-card">
            <div className="advantage-icon">📊</div>
            <h3>24/7 Trading</h3>
            <p>Always Active</p>
          </div>
          <div className="advantage-card">
            <div className="advantage-icon">🛡️</div>
            <h3>No Emotions</h3>
            <p>Pure Logic</p>
          </div>
          <div className="advantage-card">
            <div className="advantage-icon">🔒</div>
            <h3>100% Secure</h3>
            <p>Bank Grade</p>
          </div>
          <div className="advantage-card">
            <div className="advantage-icon">⚙️</div>
            <h3>Internal & External Signals</h3>
            <p>Smart Alerts</p>
          </div>
          <div className="advantage-card">
            <div className="advantage-icon">📈</div>
            <h3>Advanced Analytics</h3>
            <p>Deep Insights</p>
          </div>
          <div className="advantage-card">
            <div className="advantage-icon">💰</div>
            <h3>Long & Short Trades</h3>
            <p>Both Directions</p>
          </div>
          <div className="advantage-card">
            <div className="advantage-icon">💡</div>
            <h3>Easy & Smart Interface</h3>
            <p>User Friendly</p>
          </div>
          <div className="advantage-card">
            <div className="advantage-icon">📱</div>
            <h3>Easy & Real Value</h3>
            <p>Maximum ROI</p>
          </div>
        </div>
      </section>

      <section className="cta-final">
        <h2>Explore our pricing next</h2>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
          <Link to="/pricing" className="btn-primary">Go to Pricing</Link>
          <Link to="/" className="btn-get-started">Back to Home</Link>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h4>TradeSquare</h4>
            <p>© 2024 TradeSquare. All rights reserved.</p>
          </div>
          <div className="footer-section">
            <h4>Product</h4>
            <ul>
              <li><Link to="/features">Features</Link></li>
              <li><Link to="/pricing">Pricing</Link></li>
              <li><Link to="/faq">FAQ</Link></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Company</h4>
            <ul>
              <li><Link to="/reviews">About</Link></li>
              <li><a href="#blog">Blog</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Legal</h4>
            <ul>
              <li><a href="#privacy">Privacy</a></li>
              <li><a href="#terms">Terms</a></li>
              <li><a href="#cookies">Cookies</a></li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}

