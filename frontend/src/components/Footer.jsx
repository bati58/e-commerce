import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  const year = new Date().getFullYear();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const checkScrollTop = () => {
      if (!showScroll && window.pageYOffset > 400) {
        setShowScroll(true);
      } else if (showScroll && window.pageYOffset <= 400) {
        setShowScroll(false);
      }
    };
    window.addEventListener('scroll', checkScrollTop);
    return () => window.removeEventListener('scroll', checkScrollTop);
  }, [showScroll]);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 3000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      {/* Newsletter Band */}
      <div className="footer-newsletter-band">
        <div className="footer-newsletter-inner">
          <div className="footer-newsletter-copy">
            <div className="footer-newsletter-icon">✉️</div>
            <div>
              <h3>Stay Connected</h3>
              <p>Get coupons, exclusive offers, and new arrival alerts straight to your inbox.</p>
            </div>
          </div>
          <form className="footer-newsletter-form" onSubmit={handleSubscribe}>
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" className="footer-subscribe-btn">
              Subscribe <span>→</span>
            </button>
          </form>
          {subscribed && (
            <p className="footer-subscribed-msg">🎉 You're subscribed! Check your inbox soon.</p>
          )}
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="footer-main">
        <div className="footer-grid footer-grid-3">
          {/* Brand Column */}
          <div className="footer-brand-col">
            <Link to="/" className="footer-logo">
              <span className="footer-logo-icon">🛍️</span>
              <span className="footer-logo-text">ShopHub</span>
            </Link>
            <p className="footer-brand-desc">
              ShopHub is your one-stop destination for premium products at unbeatable prices.
              Trusted by thousands of customers across Ethiopia and beyond.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h4 className="footer-col-title">
              <span className="footer-col-icon">🔗</span> Quick Links
            </h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/products">All Products</Link></li>
              <li><Link to="/cart">Cart</Link></li>
              <li><Link to="/account">My Account</Link></li>
              <li><Link to="/orders">Track Order</Link></li>
              <li><Link to="/info/about">About Us</Link></li>
              <li><Link to="/info/contact">Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact & Info */}
          <div className="footer-col">
            <h4 className="footer-col-title">
              <span className="footer-col-icon">📍</span> Contact Us
            </h4>
            <ul className="footer-contact-list">
              <li>
                <span>📧</span>
                <a href="mailto:batidev01@gmail.com">batidev01@gmail.com</a>
              </li>
              <li>
                <span>📞</span>
                <a href="tel:+251989977058">+251 989 977 058</a>
              </li>
              <li>
                <span>📌</span>
                <span>Adama, Oromia, Ethiopia</span>
              </li>
              <li>
                <span>🕐</span>
                <span>Mon–Sat: 9AM – 8PM EAT</span>
              </li>
            </ul>

            <h4 className="footer-col-title" style={{ marginTop: "1.25rem" }}>
              <span className="footer-col-icon">💳</span> Payment Methods
            </h4>
            <div className="footer-payment-icons">
              <div className="payment-badge paypal">PayPal</div>
              <div className="payment-badge visa">VISA</div>
              <div className="payment-badge mastercard">Mastercard</div>
              <div className="payment-badge amex">Amex</div>
              <div className="payment-badge stripe">Stripe</div>
            </div>
          </div>
        </div>
      </div>

      {/* Trust Badges Row */}
      <div className="footer-trust-row">
        <div className="footer-trust-inner">
          <div className="trust-badge-item">
            <span>🔒</span>
            <div>
              <strong>Secure Payments</strong>
              <span>SSL Encrypted</span>
            </div>
          </div>
          <div className="trust-badge-item">
            <span>↩️</span>
            <div>
              <strong>Easy Returns</strong>
              <span>30-Day Policy</span>
            </div>
          </div>
          <div className="trust-badge-item">
            <span>🚚</span>
            <div>
              <strong>Free Shipping</strong>
              <span>Orders over $49</span>
            </div>
          </div>
          <div className="trust-badge-item">
            <span>🎧</span>
            <div>
              <strong>24/7 Support</strong>
              <span>Always here for you</span>
            </div>
          </div>
          <div className="trust-badge-item">
            <span>✅</span>
            <div>
              <strong>Quality Guaranteed</strong>
              <span>100% Authentic</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom-bar">
        <div className="footer-bottom-inner new-footer-bottom">
          <div className="footer-bottom-left">
            <p className="footer-copy">
              Copyright © {year} ShopHub Co. All rights reserved.
            </p>
          </div>
          
          <div className="footer-legal-links">
            <Link to="/info/terms">Terms & Conditions</Link>
            <span className="bullet-point">•</span>
            <Link to="/info/privacy">Privacy Policy</Link>
            <span className="bullet-point">•</span>
            <Link to="/info/about">About Us</Link>
            <span className="bullet-point">•</span>
            <Link to="/info/contact">Contact Us</Link>
          </div>
          
          <div className="footer-bottom-right">
            <span className="follow-text">Follow Us</span>
            <div className="footer-social-row">
              <a href="https://facebook.com/bati-jano" target="_blank" rel="noreferrer" className="footer-social-btn fb-icon" aria-label="Facebook">
                <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="https://instagram.com/bati_jano" target="_blank" rel="noreferrer" className="footer-social-btn ig-icon" aria-label="Instagram">
                <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="footer-social-btn yt-icon" aria-label="YouTube">
                <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon fill="#fff" points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/></svg>
              </a>
              <a href="https://x.com/moonba1212" target="_blank" rel="noreferrer" className="footer-social-btn x-icon" aria-label="X / Twitter">
                <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M4 4l16 16M4 20 20 4"/></svg>
              </a>
            </div>
          </div>
        </div>
      </div>
      
      {/* Floating Scroll to Top */}
      <button 
        className={`scroll-to-top-btn ${showScroll ? 'visible' : ''}`} 
        onClick={scrollToTop} 
        aria-label="Scroll to top"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m18 15-6-6-6 6"/><path d="m18 9-6-6-6 6"/></svg>
      </button>
    </footer>
  );
};

export default Footer;
