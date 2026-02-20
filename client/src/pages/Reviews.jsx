import { Link } from 'react-router-dom';
import './Home.css';

export default function Reviews() {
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

      <section className="reviews">
        <h2>Customer Reviews</h2>
        <div className="reviews-grid">
          <div className="review-card">
            <p className="review-text">"This platform changed my trading game. The automation is incredible!"</p>
            <h4 className="reviewer-name">John Smith</h4>
            <p className="reviewer-title">Trader</p>
          </div>
          <div className="review-card">
            <p className="review-text">"Best investment I've made for my trading. Highly recommend!"</p>
            <h4 className="reviewer-name">Sarah Johnson</h4>
            <p className="reviewer-title">Investor</p>
          </div>
          <div className="review-card">
            <p className="review-text">"The support team is amazing and the platform is user-friendly."</p>
            <h4 className="reviewer-name">David Martin</h4>
            <p className="reviewer-title">Entrepreneur</p>
          </div>
        </div>
      </section>

      <section className="cta-final">
        <h2>Start your journey</h2>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
          <Link to="/login" className="btn-primary">Get started today</Link>
          <Link to="/faq" className="btn-get-started">Back to FAQ</Link>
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

