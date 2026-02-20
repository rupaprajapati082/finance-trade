import { Link } from 'react-router-dom';
import './Home.css';

export default function Home() {
  return (
    <div className="home-landing">
      {/* Header */}
      <header className="home-header">
        <div className="logo">
          <span className="logo-icon">TS</span>
          <span>TradeSquare</span>
        </div>
        <nav className="nav-links">
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <a href="#faq">Answers</a>
          <a href="#reviews">About us</a>
        </nav>
        <div className="header-actions">
          <Link to="/login">Login</Link>
          <Link to="/login" className="btn-get-started">Get started</Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg">
          <div className="sound-waves">
            <div className="wave wave-1"></div>
            <div className="wave wave-2"></div>
            <div className="wave wave-3"></div>
            <div className="wave wave-4"></div>
            <div className="wave wave-5"></div>
          </div>
          <div className="earth-glow"></div>
        </div>

        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Look first <span className="line-break">/ Then leap.</span>
            </h1>
            <p className="hero-subtitle">
              The best trades require research, then commitment.
            </p>
            <Link to="/login" className="cta-button">
              Get started for free
            </Link>
            <p className="cta-hint">$0 forever, no credit card needed</p>
          </div>

          <div className="hero-visual">
            <div className="astronaut">
              <div className="astronaut-body"></div>
              <div className="astronaut-head"></div>
              <div className="astronaut-arm"></div>
            </div>
            <div className="pod-ring-container">
              <div className="pod-ring ring-1"></div>
              <div className="pod-ring ring-2"></div>
              <div className="pod-ring ring-3"></div>
            </div>
            <div className="earth-bg"></div>
          </div>
        </div>

        <div className="hero-profile">
          <div className="profile-avatar"></div>
          <div className="profile-info">
            <h4>Scott "Kidd" Poteet</h4>
            <p>Polaris Dawn astronaut</p>
          </div>
          <div className="profile-badge">Space mission</div>
        </div>
      </section>

      {/* Dashboard Preview Section */}
      <section className="dashboard-preview">
        <div className="preview-header">
          <h2>Dashboard Preview</h2>
          <Link to="/login" className="btn-primary">Open App</Link>
        </div>

        <div className="preview-stats-grid">
          <div className="stat-card featured">
            <div className="stat-header">
              <span className="stat-label">Total Balance</span>
              <div className="stat-icon">💰</div>
            </div>
            <div className="stat-value">₹100,000.00</div>
            <div className="stat-change positive">
              <span>+2.5%</span> <span>this week</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-header">
              <span className="stat-label">Today's P&L</span>
              <div className="stat-icon">📈</div>
            </div>
            <div className="stat-value" style={{ color: '#16a34a' }}>+₹3,240.50</div>
            <div className="stat-change positive">▲ 1.8%</div>
          </div>

          <div className="stat-card">
            <div className="stat-header">
              <span className="stat-label">Open Positions</span>
              <div className="stat-icon">⚡</div>
            </div>
            <div className="stat-value">3</div>
            <span className="stat-label" style={{ marginTop: '0.5rem' }}>Active trades</span>
          </div>
        </div>

        <div className="preview-market-title">
          <span>Live Market</span>
          <Link to="/login" className="view-all-link">Open Trading →</Link>
        </div>

        <div className="preview-market-grid">
          {[
            { sym: 'TCS', price: '₹3,742.80', ch: '+0.72%' },
            { sym: 'INFY', price: '₹1,487.10', ch: '-0.34%' },
            { sym: 'RELI', price: '₹2,413.55', ch: '+1.12%' },
            { sym: 'HDFB', price: '₹1,563.00', ch: '+0.26%' },
            { sym: 'SBIN', price: '₹828.90', ch: '-0.18%' },
            { sym: 'ICIC', price: '₹1,128.40', ch: '+0.45%' },
          ].map((p) => {
            const up = p.ch.includes('+');
            return (
              <div key={p.sym} className="market-card">
                <div className="ticker-info">
                  <div className="ticker-icon">{p.sym[0]}</div>
                  <div>
                    <span className="ticker-symbol">{p.sym}</span>
                    <span className="ticker-name">Stock</span>
                  </div>
                </div>
                <div className="price-info">
                  <span className="current-price">{p.price}</span>
                  <span className={`price-change ${up ? 'up' : 'down'}`}>{p.ch}</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Advantages Section */}
      <section className="advantages" id="features">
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

      {/* Our Bots Section */}
      <section className="our-bots" id="pricing">
        <h2>Our Bots</h2>
        <div className="bots-grid">
          <div className="bot-card">
            <div className="bot-icon">🤖</div>
            <h3>TradeSquare Signal Bot</h3>
            <p>Get real-time trading signals. We analyze market data and send you the best trading opportunities 24/7.</p>
            <Link to="/login" className="bot-btn">Get Bot</Link>
          </div>
          <div className="bot-card">
            <div className="bot-icon">💼</div>
            <h3>Market Entry Bot</h3>
            <p>Automatically find the best entry points. We use advanced algorithms and execute trades at the perfect moment.</p>
            <Link to="/login" className="bot-btn">Get Bot</Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq" id="faq">
        <h2>Answers and Questions</h2>
        <div className="faq-container">
          <div className="faq-column">
            <h3>General Questions</h3>
            <div className="faq-item">
              <h4>What can trade constitute and why should I start now?</h4>
              <p>Trading can constitute buying and selling of securities, cryptocurrencies, commodities, or currencies. Starting now allows you to build experience and potentially benefit from market movements early on.</p>
            </div>
            <div className="faq-item">
              <h4>Is there a fee or subscription?</h4>
              <p>We offer flexible pricing models. Some features are free, while premium features may have subscription options. Check our pricing page for details.</p>
            </div>
            <div className="faq-item">
              <h4>Can you review my portfolio?</h4>
              <p>Yes, our advanced analytics can review and provide insights on your portfolio performance, risk levels, and optimization suggestions.</p>
            </div>
          </div>
          <div className="faq-column">
            <h3>Specific Details</h3>
            <div className="faq-item">
              <h4>Why do I need our bot?</h4>
              <p>Our bot removes emotions from trading, operates 24/7, analyzes more data than humans can, and executes trades faster.</p>
            </div>
            <div className="faq-item">
              <h4>How do I create an account?</h4>
              <p>Click the "Get started" button, fill in your details, verify your email, and you're ready to begin trading.</p>
            </div>
            <div className="faq-item">
              <h4>How often do you update?</h4>
              <p>We continuously update our algorithms and features. Major updates occur monthly with minor improvements rolling out weekly.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Exchange Partners Section */}
      <section className="exchange-partners">
        <h2>Exchange Partners</h2>
        <div className="partners-grid">
          <div className="partner">Bitfinex</div>
          <div className="partner">Bitamp</div>
          <div className="partner">Poloniex</div>
          <div className="partner">Coinbase</div>
          <div className="partner">Kraken</div>
          <div className="partner">Bitrex</div>
          <div className="partner">OKCoin</div>
          <div className="partner">Binance</div>
          <div className="partner">Huobi</div>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section className="reviews" id="reviews">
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

      {/* CTA Section */}
      <section className="cta-final">
        <h2>No obligations. No contracts.</h2>
        <Link to="/login" className="btn-primary">Get started today</Link>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h4>TradeSquare</h4>
            <p>© 2024 TradeSquare. All rights reserved.</p>
          </div>
          <div className="footer-section">
            <h4>Product</h4>
            <ul>
              <li><a href="#features">Features</a></li>
              <li><a href="#pricing">Pricing</a></li>
              <li><a href="#faq">FAQ</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Company</h4>
            <ul>
              <li><a href="#about">About</a></li>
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
