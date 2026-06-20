import { useMemo, useState, useRef, useEffect } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../state/AuthContext.jsx";
import { useCart } from "../state/CartContext.jsx";

const CATEGORY_OPTIONS = [
  { label: "Electronics", value: "Electronics", icon: "💻" },
  { label: "Fashion", value: "Fashion", icon: "👗" },
  { label: "Home & Living", value: "Home & Living", icon: "🏡" },
  { label: "Beauty & Care", value: "Beauty & Personal Care", icon: "✨" },
  { label: "Accessories", value: "Accessories", icon: "⌚" },
  { label: "Sports & Outdoors", value: "Sports & Outdoors", icon: "⚽" },
  { label: "Automotive", value: "Automotive", icon: "🚗" },
  { label: "Office & Stationery", value: "Office & Stationery", icon: "📎" },
];

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cartItems } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const [search, setSearch] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const [isCategoryMenuOpen, setIsCategoryMenuOpen] = useState(false);
  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);
  const [isCountryMenuOpen, setIsCountryMenuOpen] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState("Ethiopia");
  const [announcementVisible, setAnnouncementVisible] = useState(true);
  const categoryRef = useRef(null);
  const accountRef = useRef(null);
  const countryRef = useRef(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClick = (e) => {
      if (categoryRef.current && !categoryRef.current.contains(e.target)) {
        setIsCategoryMenuOpen(false);
      }
      if (accountRef.current && !accountRef.current.contains(e.target)) {
        setIsAccountMenuOpen(false);
      }
      if (countryRef.current && !countryRef.current.contains(e.target)) {
        setIsCountryMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const handleLogout = () => {
    logout();
    setIsMobileMenuOpen(false);
    setIsMobileSearchOpen(false);
    setIsAccountMenuOpen(false);
    setIsCountryMenuOpen(false);
    navigate("/");
  };

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    const trimmed = search.trim();
    setIsMobileMenuOpen(false);
    setIsMobileSearchOpen(false);
    navigate(trimmed ? `/products?search=${encodeURIComponent(trimmed)}` : "/products");
  };

  const handleCategoryNavigate = (value) => {
    setIsCategoryMenuOpen(false);
    setIsMobileMenuOpen(false);
    navigate(value ? `/products?category=${encodeURIComponent(value)}` : "/products");
  };

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + Number(item.quantity || 0), 0),
    [cartItems]
  );

  const closeMobilePanels = () => {
    setIsMobileMenuOpen(false);
    setIsMobileSearchOpen(false);
  };

  const isProductsRoute = location.pathname === "/products";
  const wishlistActive = isProductsRoute && location.search.includes("wishlist=1");
  const accountPath = user ? "/account" : "/login";

  const mobileBottomLinkClassName = ({ isActive }) =>
    `mobile-bottom-link${isActive ? " active" : ""}`;

  return (
    <header className="navbar-wrapper">
      {/* Announcement Bar */}
      {announcementVisible && (
        <div className="announcement-bar">
          <div className="announcement-content">
            <span>🎉 FREE Shipping on orders over $49 &nbsp;|&nbsp; 🔥 Flash Sale — Up to 50% OFF today!</span>
            <span className="announcement-code">Use code: <strong>SAVE10</strong></span>
          </div>
          <button
            className="announcement-close"
            onClick={() => setAnnouncementVisible(false)}
            aria-label="Close announcement"
          >
            ×
          </button>
        </div>
      )}

      {/* Main Navbar */}
      <nav className="navbar">
        <div className="navbar-inner">

          {/* ── Mobile top bar ── */}
          <div className="mobile-top-bar">
            <button
              type="button"
              className="mobile-icon-btn"
              aria-label="Open navigation menu"
              aria-expanded={isMobileMenuOpen}
              onClick={() => { setIsMobileMenuOpen(p => !p); setIsMobileSearchOpen(false); }}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>

            <Link to="/" className="brand mobile-brand" onClick={closeMobilePanels}>
              <span className="brand-icon">🛍️</span>
              <span className="brand-text">ShopHub</span>
            </Link>

            <div className="mobile-top-actions">
              <button
                type="button"
                className={`mobile-icon-btn${isMobileSearchOpen ? " active" : ""}`}
                aria-label="Open search"
                onClick={() => { setIsMobileSearchOpen(p => !p); setIsMobileMenuOpen(false); }}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m21 21-4.3-4.3M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z" />
                </svg>
              </button>
              <NavLink to="/cart" className="mobile-icon-btn mobile-cart-btn" onClick={closeMobilePanels}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M8 18a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM18 18a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM3 4h2l2.2 10.3A2 2 0 0 0 9.15 16H19a2 2 0 0 0 1.95-1.56L22 8H7.2" />
                </svg>
                {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
              </NavLink>
            </div>
          </div>

          {/* ── Mobile search panel ── */}
          <div className={`mobile-search-panel${isMobileSearchOpen ? " open" : ""}`}>
            <form className="mobile-search-form" onSubmit={handleSearchSubmit}>
              <input
                type="text"
                placeholder="Search related products…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <button type="submit" className="search-submit-btn">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m21 21-4.3-4.3M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z" />
                </svg>
              </button>
            </form>
          </div>

          {/* ── Mobile menu panel ── */}
          <div className={`mobile-menu-panel${isMobileMenuOpen ? " open" : ""}`}>
            <div className="mobile-menu-links">
              <NavLink to="/" className="mobile-nav-link" onClick={closeMobilePanels}>🏠 Home</NavLink>
              <NavLink to="/products" className="mobile-nav-link" onClick={closeMobilePanels}>🛍 All Products</NavLink>
              <NavLink to="/products?wishlist=1" className="mobile-nav-link" onClick={closeMobilePanels}>❤️ Wishlist</NavLink>
              <NavLink to="/cart" className="mobile-nav-link" onClick={closeMobilePanels}>🛒 Cart ({cartCount})</NavLink>
              <NavLink to={accountPath} className="mobile-nav-link" onClick={closeMobilePanels}>👤 Account</NavLink>
              {user && (
                <NavLink to="/orders" className="mobile-nav-link" onClick={closeMobilePanels}>📦 My Orders</NavLink>
              )}
              {user ? (
                <button className="mobile-nav-link mobile-logout-btn" onClick={handleLogout}>🚪 Logout</button>
              ) : (
                <>
                  <NavLink to="/login" className="mobile-nav-link" onClick={closeMobilePanels}>🔑 Login</NavLink>
                  <NavLink to="/signup" className="mobile-nav-link mobile-signup-link" onClick={closeMobilePanels}>✨ Sign Up Free</NavLink>
                </>
              )}
            </div>
            <div className="mobile-menu-categories">
              <p className="mobile-category-title">Browse Categories</p>
              <div className="mobile-category-list">
                {CATEGORY_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    className="mobile-category-btn"
                    onClick={() => handleCategoryNavigate(opt.value)}
                  >
                    <span>{opt.icon}</span>
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* ── Desktop nav row ── */}
          <div className="desktop-nav-row">
            {/* Logo */}
            <Link to="/" className="brand">
              <span className="brand-icon">🛍️</span>
              <span className="brand-text">ShopHub</span>
            </Link>

            {/* Explore / Category dropdown */}
            <div className="nav-category-dropdown" ref={categoryRef}>
              <button
                className={`nav-explore-btn${isCategoryMenuOpen ? " open" : ""}`}
                onClick={() => setIsCategoryMenuOpen(p => !p)}
                aria-expanded={isCategoryMenuOpen}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" className="hamburger-icon">
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
                Explore
                <svg viewBox="0 0 24 24" aria-hidden="true" className={`chevron-icon${isCategoryMenuOpen ? " rotated" : ""}`}>
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
              {isCategoryMenuOpen && (
                <div className="category-mega-menu">
                  <div className="mega-menu-header">All Categories</div>
                  <div className="mega-menu-grid">
                    {CATEGORY_OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        className="mega-menu-item"
                        onClick={() => handleCategoryNavigate(opt.value)}
                      >
                        <span className="mega-icon">{opt.icon}</span>
                        <span>{opt.label}</span>
                      </button>
                    ))}
                  </div>
                  <div className="mega-menu-footer">
                    <button className="mega-view-all" onClick={() => handleCategoryNavigate("")}>
                      View All Products →
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Search bar */}
            <form className="nav-search-form" onSubmit={handleSearchSubmit}>
              <div className="nav-search-category-wrap">
                <select className="nav-search-category" defaultValue="">
                  <option value="">All Categories</option>
                  {CATEGORY_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>
              <input
                type="text"
                placeholder="Search related products…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <div className="nav-search-country-wrap">
                <select className="nav-search-country" defaultValue="US">
                  <option value="US">US</option>
                  <option value="UK">UK</option>
                  <option value="CA">CA</option>
                  <option value="AU">AU</option>
                  <option value="ET">ET</option>
                  <option value="DE">DE</option>
                  <option value="FR">FR</option>
                  <option value="JP">JP</option>
                </select>
              </div>
              <button type="submit" className="nav-search-btn" aria-label="Search">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m21 21-4.3-4.3M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z" />
                </svg>
              </button>
            </form>

            <div className="nav-right-actions">
              {/* Country dropdown */}
              <div className="nav-account-dropdown" ref={countryRef}>
                <button
                  className={`nav-text-action${isCountryMenuOpen ? " active" : ""}`}
                  onClick={() => setIsCountryMenuOpen(p => !p)}
                  aria-expanded={isCountryMenuOpen}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="nav-action-icon">
                    <rect x="1" y="3" width="15" height="13"></rect>
                    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
                    <circle cx="5.5" cy="18.5" r="2.5"></circle>
                    <circle cx="18.5" cy="18.5" r="2.5"></circle>
                  </svg>
                  <span>{selectedCountry}</span>
                  <svg viewBox="0 0 24 24" aria-hidden="true" className={`chevron-icon small${isCountryMenuOpen ? " rotated" : ""}`}>
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>
                {isCountryMenuOpen && (
                  <div className="account-dropdown-menu" style={{ width: '160px' }}>
                    <button className="account-menu-item" onClick={() => { setSelectedCountry("Ethiopia"); setIsCountryMenuOpen(false); }}>
                      🇪🇹 Ethiopia
                    </button>
                    <button className="account-menu-item" onClick={() => { setSelectedCountry("Kenya"); setIsCountryMenuOpen(false); }}>
                      🇰🇪 Kenya
                    </button>
                    <button className="account-menu-item" onClick={() => { setSelectedCountry("Nigeria"); setIsCountryMenuOpen(false); }}>
                      🇳🇬 Nigeria
                    </button>
                    <button className="account-menu-item" onClick={() => { setSelectedCountry("South Africa"); setIsCountryMenuOpen(false); }}>
                      🇿🇦 South Africa
                    </button>
                    <button className="account-menu-item" onClick={() => { setSelectedCountry("USA"); setIsCountryMenuOpen(false); }}>
                      🇺🇸 USA
                    </button>
                  </div>
                )}
              </div>

              <button className="nav-text-action">
                <svg viewBox="0 0 24 24" aria-hidden="true" className="nav-action-icon"><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>
                <span>English</span>
              </button>

              {/* Account dropdown */}
              <div className="nav-account-dropdown" ref={accountRef}>
                <button
                  className={`nav-text-action${isAccountMenuOpen ? " active" : ""}`}
                  onClick={() => setIsAccountMenuOpen(p => !p)}
                  aria-expanded={isAccountMenuOpen}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="nav-action-icon">
                    <path d="M12 13a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9ZM4 21a8 8 0 0 1 16 0" />
                  </svg>
                  <span>{user ? (user.name?.split(" ")[0] || "Account") : "Account"}</span>
                  <svg viewBox="0 0 24 24" aria-hidden="true" className={`chevron-icon small${isAccountMenuOpen ? " rotated" : ""}`}>
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>
                {isAccountMenuOpen && (
                  <div className="account-dropdown-menu">
                    {user ? (
                      <>
                        <div className="account-menu-user">
                          <div className="account-avatar">{(user.name?.[0] || "U").toUpperCase()}</div>
                          <div>
                            <p className="account-name">{user.name || "User"}</p>
                            <p className="account-email">{user.email || ""}</p>
                          </div>
                        </div>
                        <div className="account-menu-divider" />
                        <Link to="/account" className="account-menu-item" onClick={() => setIsAccountMenuOpen(false)}>
                          👤 My Profile
                        </Link>
                        <Link to="/orders" className="account-menu-item" onClick={() => setIsAccountMenuOpen(false)}>
                          📦 Your Orders
                        </Link>
                        <Link to="/orders" className="account-menu-item" onClick={() => setIsAccountMenuOpen(false)}>
                          🚚 Track Order
                        </Link>
                        <Link to="/products?wishlist=1" className="account-menu-item" onClick={() => setIsAccountMenuOpen(false)}>
                          ❤️ Your Wishlist
                        </Link>
                        <div className="account-menu-divider" />
                        <button className="account-menu-item account-logout" onClick={handleLogout}>
                          🚪 Sign Out
                        </button>
                      </>
                    ) : (
                      <>
                        <div className="account-menu-guest">
                          <p>Welcome</p>
                        </div>
                        <Link to="/login" className="account-menu-cta" onClick={() => setIsAccountMenuOpen(false)}>
                          Sign In
                        </Link>
                        <div className="account-menu-divider" />
                        <Link to="/signup" className="account-menu-item" onClick={() => setIsAccountMenuOpen(false)}>
                          👤 Create an Account
                        </Link>
                        <Link to="/orders" className="account-menu-item" onClick={() => setIsAccountMenuOpen(false)}>
                          📦 Your Orders
                        </Link>
                        <Link to="/orders" className="account-menu-item" onClick={() => setIsAccountMenuOpen(false)}>
                          🚚 Track Order
                        </Link>
                        <Link to="/products?wishlist=1" className="account-menu-item" onClick={() => setIsAccountMenuOpen(false)}>
                          ❤️ Your Wishlist
                        </Link>
                      </>
                    )}
                  </div>
                )}
              </div>

              {/* Cart */}
              <NavLink to="/cart" className="nav-text-action cart-action">
                <div className="cart-icon-wrap">
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="nav-action-icon">
                    <path d="M8 18a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM18 18a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM3 4h2l2.2 10.3A2 2 0 0 0 9.15 16H19a2 2 0 0 0 1.95-1.56L22 8H7.2" />
                  </svg>
                  {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                </div>
              </NavLink>
            </div>
          </div>


        </div>
      </nav>

      {/* ── Mobile Bottom Nav ── */}
      <nav className="mobile-bottom-nav" aria-label="Mobile Navigation">
        <NavLink to="/" className={mobileBottomLinkClassName} onClick={closeMobilePanels}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4.5v-5h-5v5H5a1 1 0 0 1-1-1v-9.5Z" />
          </svg>
          <span>Home</span>
        </NavLink>
        <button
          type="button"
          className={`mobile-bottom-link mobile-bottom-btn${isMobileSearchOpen ? " active" : ""}`}
          onClick={() => { setIsMobileSearchOpen(p => !p); setIsMobileMenuOpen(false); }}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m21 21-4.3-4.3M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z" />
          </svg>
          <span>Search</span>
        </button>
        <NavLink to="/products?wishlist=1" className={mobileBottomLinkClassName} onClick={closeMobilePanels}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 21c-.25 0-.5-.09-.7-.27C6.15 16.1 3 13.36 3 9.99A4.97 4.97 0 0 1 8 5a4.9 4.9 0 0 1 4 2.03A4.9 4.9 0 0 1 16 5a4.97 4.97 0 0 1 5 4.99c0 3.37-3.15 6.11-8.3 10.74-.2.18-.45.27-.7.27Z" />
          </svg>
          <span>Wishlist</span>
        </NavLink>
        <NavLink to="/cart" className={mobileBottomLinkClassName} onClick={closeMobilePanels}>
          <div style={{ position: "relative", display: "inline-block" }}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8 18a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM18 18a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM3 4h2l2.2 10.3A2 2 0 0 0 9.15 16H19a2 2 0 0 0 1.95-1.56L22 8H7.2" />
            </svg>
            {cartCount > 0 && <span className="cart-badge mobile-bottom-badge">{cartCount}</span>}
          </div>
          <span>Cart</span>
        </NavLink>
        <NavLink to={accountPath} className={mobileBottomLinkClassName} onClick={closeMobilePanels}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 13a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9ZM4 21a8 8 0 0 1 16 0" />
          </svg>
          <span>Account</span>
        </NavLink>
      </nav>
    </header>
  );
};

export default Navbar;
