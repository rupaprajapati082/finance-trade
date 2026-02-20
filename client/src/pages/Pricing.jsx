import { Link } from 'react-router-dom';
import './Home.css';

export default function Pricing() {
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

      <section className="our-bots">
        <h2>Our Bots</h2>
        <div className="bots-grid">
          <div className="bot-card">
            <div className="bot-icon">🤖</div>
            <h3>TradeSquare Signal Bot</h3>
            <p>Real-time trading signals with 24/7 monitoring.</p>
            <Link to="/login" className="bot-btn">Get Bot</Link>
          </div>
          <div className="bot-card">
            <div className="bot-icon">💼</div>
            <h3>Market Entry Bot</h3>
            <p>Advanced algorithms to find the perfect entries.</p>
            <Link to="/login" className="bot-btn">Get Bot</Link>
          </div>
        </div>
      </section>

      <section className="cta-final">
        <h2>Have questions? Read FAQs</h2>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
          <Link to="/faq" className="btn-primary">Go to FAQ</Link>
          <Link to="/features" className="btn-get-started">Back to Features</Link>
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

