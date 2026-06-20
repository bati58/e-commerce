import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import apiClient from "../utils/apiClient.js";
import ProductCard from "../components/ProductCard.jsx";

const FLASH_SALE_START_SECONDS = 2 * 60 * 60 + 12 * 60 + 45;

const CATEGORY_TILES = [
  { name: "Electronics", search: "Electronics", icon: "💻", color: "#dbeafe", accent: "#2563eb" },
  { name: "Fashion", search: "Fashion", icon: "👗", color: "#fce7f3", accent: "#db2777" },
  { name: "Home & Living", search: "Home & Living", icon: "🏡", color: "#dcfce7", accent: "#16a34a" },
  { name: "Beauty & Care", search: "Beauty & Personal Care", icon: "✨", color: "#fef9c3", accent: "#ca8a04" },
  { name: "Accessories", search: "Accessories", icon: "⌚", color: "#ede9fe", accent: "#7c3aed" },
  { name: "Sports", search: "Sports & Outdoors", icon: "⚽", color: "#ffedd5", accent: "#ea580c" },
  { name: "Automotive", search: "Automotive", icon: "🚗", color: "#f1f5f9", accent: "#475569" },
  { name: "Office", search: "Office & Stationery", icon: "📎", color: "#ecfdf5", accent: "#059669" },
];

const TRUST_POINTS = [
  { icon: "🚚", title: "Free Shipping", description: "On all orders above $49" },
  { icon: "🔒", title: "Secure Payments", description: "SSL encrypted checkout" },
  { icon: "↩️", title: "Easy Returns", description: "30-day hassle-free returns" },
  { icon: "🎧", title: "24/7 Support", description: "Always here to help you" },
];

const TESTIMONIALS = [
  { name: "Bekam G.", role: "Verified Buyer", rating: 5, text: "Fast delivery and the quality matched exactly what I saw online. Will definitely shop again!" },
  { name: "Teshome W.", role: "Verified Buyer", rating: 5, text: "Checkout was smooth and customer support answered right away. Best online store!" },
  { name: "Aisha K.", role: "Verified Buyer", rating: 5, text: "Great pricing on watches and clothing. Amazing experience from browsing to delivery." },
  { name: "Michael S.", role: "Verified Buyer", rating: 4, text: "Wide selection of products and very competitive prices. Highly recommended!" },
  { name: "Helen G.", role: "Verified Buyer", rating: 5, text: "Packaging was perfect and the product arrived earlier than expected. Love ShopHub!" },
  { name: "Begonet D.", role: "Verified Buyer", rating: 5, text: "Customer service is top notch. They helped me track my order in real-time." },
];

const BANNER_SLIDES = [
  {
    badge: "🔥 Flash Sale",
    title: "Big Sale Up To 50% OFF",
    subtitle: "On Trending Picks",
    desc: "Shop electronics, fashion, beauty, and more with secure checkout and fast delivery.",
    cta: "Shop Now",
    gradient: "linear-gradient(135deg, #0f172a 0%, #1e1b4b 55%, #4338ca 100%)",
    accent: "#818cf8",
  },
  {
    badge: "🆕 New Arrivals",
    title: "Discover What's",
    subtitle: "New This Season",
    desc: "Explore the latest collections across all categories — fresh styles for every taste.",
    cta: "Explore Now",
    gradient: "linear-gradient(135deg, #064e3b 0%, #065f46 55%, #059669 100%)",
    accent: "#6ee7b7",
  },
  {
    badge: "⭐ Best Sellers",
    title: "Top Rated Products",
    subtitle: "Loved By Thousands",
    desc: "Our most popular items, handpicked by real customers just like you.",
    cta: "View Best Sellers",
    gradient: "linear-gradient(135deg, #7c2d12 0%, #9a3412 55%, #ea580c 100%)",
    accent: "#fed7aa",
  },
];

const formatCountdown = (totalSeconds) => {
  const h = Math.floor(totalSeconds / 3600).toString().padStart(2, "0");
  const m = Math.floor((totalSeconds % 3600) / 60).toString().padStart(2, "0");
  const s = (totalSeconds % 60).toString().padStart(2, "0");
  return { h, m, s };
};

const StarRating = ({ rating }) => {
  const full = Math.round(rating);
  return (
    <span className="star-rating">
      {"★".repeat(full)}{"☆".repeat(5 - full)}
    </span>
  );
};

const ProductRailSection = ({ title, subtitle, products, linkQuery }) => (
  <section className="home-section product-rail-section">
    <div className="section-head">
      <div>
        <h2>{title}</h2>
        {subtitle && <p className="section-subtitle">{subtitle}</p>}
      </div>
      <Link to={`/products${linkQuery || ""}`} className="section-view-all">
        View All <span>→</span>
      </Link>
    </div>
    {products.length === 0 ? (
      <p className="section-note">Products will appear here when data is available.</p>
    ) : (
      <div className="product-rail">
        {products.map((product) => (
          <ProductCard key={`${title}-${product._id}`} product={product} />
        ))}
      </div>
    )}
  </section>
);

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [secondsLeft, setSecondsLeft] = useState(FLASH_SALE_START_SECONDS);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    apiClient.get("/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.error(err));
  }, []);

  // Countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev <= 1 ? FLASH_SALE_START_SECONDS : prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Hero auto-slide
  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % BANNER_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!isSubscribed) return;
    const t = setTimeout(() => setIsSubscribed(false), 3000);
    return () => clearTimeout(t);
  }, [isSubscribed]);

  const featuredProducts = useMemo(() => products.slice(0, 8), [products]);
  const newArrivals = useMemo(() =>
    [...products].sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)).slice(0, 8),
    [products]);
  const bestSellers = useMemo(() =>
    [...products].sort((a, b) => a.stock - b.stock).slice(0, 8),
    [products]);
  const limitedOffers = useMemo(() =>
    [...products].sort((a, b) => b.price - a.price).slice(0, 8),
    [products]);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setIsSubscribed(true);
    setNewsletterEmail("");
  };

  const { h, m, s } = formatCountdown(secondsLeft);
  const slide = BANNER_SLIDES[slideIndex];

  return (
    <div className="home-page">
      <div className="container">

        {/* ── Hero Slider ── */}
        <section className="hero-panel" style={{ background: slide.gradient }}>
          <div className="hero-copy">
            <span className="hero-badge">{slide.badge}</span>
            <h1>
              {slide.title}
              <br />
              <span style={{ color: slide.accent }}>{slide.subtitle}</span>
            </h1>
            <p>{slide.desc}</p>
            <div className="hero-cta">
              <Link to="/products" className="btn-primary hero-cta-btn">
                {slide.cta} →
              </Link>
              <a href="#category-grid" className="btn-secondary hero-secondary-btn">
                Browse Categories
              </a>
            </div>
          </div>

          <div className="hero-media">
            {featuredProducts.slice(0, 4).map((product, i) => (
              <Link to={`/products/${product._id}`} key={product._id} className="hero-img-wrap">
                <img
                  src={product.image}
                  alt={product.name}
                  loading={i === 0 ? "eager" : "lazy"}
                  fetchPriority={i === 0 ? "high" : "auto"}
                  decoding="async"
                />
              </Link>
            ))}
            {featuredProducts.length === 0 && (
              <div className="hero-fallback">Product showcase appears here</div>
            )}
          </div>

          {/* Slide dots */}
          <div className="hero-dots">
            {BANNER_SLIDES.map((_, i) => (
              <button
                key={i}
                className={`hero-dot${i === slideIndex ? " active" : ""}`}
                onClick={() => setSlideIndex(i)}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
        </section>

        {/* ── Category Quick-Links Strip ── */}
        <section className="category-quick-strip">
          {CATEGORY_TILES.map((cat) => (
            <Link
              key={cat.name}
              to={`/products?category=${encodeURIComponent(cat.search)}`}
              className="category-quick-item"
              style={{ "--cat-bg": cat.color, "--cat-accent": cat.accent }}
            >
              <div className="category-quick-icon">{cat.icon}</div>
              <span>{cat.name}</span>
            </Link>
          ))}
        </section>

        {/* ── Flash Sale Countdown ── */}
        <section className="flash-sale-banner">
          <div className="flash-sale-left">
            <span className="flash-sale-fire">🔥</span>
            <div>
              <p className="flash-sale-label">Flash Sale</p>
              <p className="flash-sale-sub">Deals end soon — grab yours now!</p>
            </div>
          </div>
          <div className="flash-countdown">
            <div className="countdown-block">
              <span className="countdown-num">{h}</span>
              <span className="countdown-unit">Hours</span>
            </div>
            <span className="countdown-sep">:</span>
            <div className="countdown-block">
              <span className="countdown-num">{m}</span>
              <span className="countdown-unit">Mins</span>
            </div>
            <span className="countdown-sep">:</span>
            <div className="countdown-block">
              <span className="countdown-num">{s}</span>
              <span className="countdown-unit">Secs</span>
            </div>
          </div>
          <Link to="/products" className="flash-sale-cta">Shop Flash Deals →</Link>
        </section>

        {/* ── Product Rails ── */}
        <ProductRailSection
          title="Featured Products"
          subtitle="Handpicked just for you"
          products={featuredProducts}
        />
        <ProductRailSection
          title="New Arrivals"
          subtitle="Fresh this week"
          products={newArrivals}
        />

        {/* ── Category Grid (full) ── */}
        <section id="category-grid" className="home-section">
          <div className="section-head">
            <div>
              <h2>Shop By Category</h2>
              <p className="section-subtitle">Find exactly what you're looking for</p>
            </div>
            <Link to="/products" className="section-view-all">View All <span>→</span></Link>
          </div>
          <div className="category-grid">
            {CATEGORY_TILES.map((cat) => (
              <Link
                key={cat.name}
                className="category-tile"
                to={`/products?category=${encodeURIComponent(cat.search)}`}
                style={{ "--cat-bg": cat.color, "--cat-accent": cat.accent }}
              >
                <div className="category-tile-icon">{cat.icon}</div>
                <h3>{cat.name}</h3>
              </Link>
            ))}
          </div>
        </section>

        <ProductRailSection
          title="Best Sellers"
          subtitle="Most popular among our shoppers"
          products={bestSellers}
        />

        {/* ── Trust Strip ── */}
        <section className="trust-strip">
          {TRUST_POINTS.map((point) => (
            <article key={point.title} className="trust-card">
              <div className="trust-icon">{point.icon}</div>
              <div>
                <h3>{point.title}</h3>
                <p>{point.description}</p>
              </div>
            </article>
          ))}
        </section>

        <ProductRailSection
          title="Limited Offers"
          subtitle="Don't miss these exclusive deals"
          products={limitedOffers}
        />

        {/* ── Testimonials ── */}
        <section className="home-section">
          <div className="section-head">
            <div>
              <h2>What Our Customers Say</h2>
              <p className="section-subtitle">Trusted by thousands of happy shoppers</p>
            </div>
          </div>
          <div className="testimonial-grid">
            {TESTIMONIALS.map((review) => (
              <article className="testimonial-card" key={review.name}>
                <div className="testimonial-header">
                  <div className="testimonial-avatar">
                    {review.name[0]}
                  </div>
                  <div>
                    <h4>{review.name}</h4>
                    <span className="testimonial-role">{review.role}</span>
                  </div>
                </div>
                <StarRating rating={review.rating} />
                <p className="testimonial-text">"{review.text}"</p>
              </article>
            ))}
          </div>
        </section>

        {/* ── Newsletter ── */}
        <section className="newsletter-panel">
          <div className="newsletter-bg-icons">
            <span>✉️</span>
            <span>🎁</span>
            <span>🔖</span>
          </div>
          <div className="newsletter-content">
            <div className="newsletter-copy">
              <h2>Stay in the Loop</h2>
              <p>Subscribe and get weekly deals, new arrivals & exclusive flash offers.</p>
            </div>
            <form className="newsletter-form" onSubmit={handleNewsletterSubmit}>
              <input
                type="email"
                placeholder="Your email address"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                required
              />
              <button type="submit" className="btn-primary newsletter-btn">
                Subscribe <span>→</span>
              </button>
            </form>
            {isSubscribed && (
              <p className="newsletter-success">
                🎉 You're subscribed! Check your inbox soon.
              </p>
            )}
          </div>
        </section>

      </div>
    </div>
  );
};

export default HomePage;
