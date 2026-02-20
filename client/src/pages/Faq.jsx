import { Link } from 'react-router-dom';
import './Home.css';

export default function Faq() {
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

      <section className="faq">
        <h2>Answers and Questions</h2>
        <div className="faq-container">
          <div className="faq-column">
            <h3>General Questions</h3>
            <div className="faq-item">
              <h4>What can trade constitute and why should I start now?</h4>
              <p>Trading can include securities, crypto, commodities, or currencies. Starting early builds experience and discipline.</p>
            </div>
            <div className="faq-item">
              <h4>Is there a fee or subscription?</h4>
              <p>Flexible pricing with both free and premium plans.</p>
            </div>
            <div className="faq-item">
              <h4>Can you review my portfolio?</h4>
              <p>Advanced analytics provide performance and risk insights.</p>
            </div>
          </div>
          <div className="faq-column">
            <h3>Specific Details</h3>
            <div className="faq-item">
              <h4>Why do I need our bot?</h4>
              <p>Removes emotions, works 24/7, and executes faster.</p>
            </div>
            <div className="faq-item">
              <h4>How do I create an account?</h4>
              <p>Click “Get started”, fill details, verify email, and begin.</p>
            </div>
            <div className="faq-item">
              <h4>How often do you update?</h4>
              <p>Major updates monthly with weekly improvements.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-final">
        <h2>Read what users say</h2>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
          <Link to="/reviews" className="btn-primary">Go to Reviews</Link>
          <Link to="/pricing" className="btn-get-started">Back to Pricing</Link>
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

