import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import apiClient from "../utils/apiClient.js";
import { useAuth } from "../state/AuthContext.jsx";

const SignupPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await apiClient.post("/users/register", { name, email, password });
      login(res.data);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-layout">
      <div className="auth-visual signup-visual">
        <div className="auth-visual-content">
          <div className="auth-visual-icon">🚀</div>
          <h2>Join ShopHub</h2>
          <p>Create your free account and start shopping from thousands of premium products.</p>
          <div className="auth-visual-features">
            <div className="auth-feature"><span>🎁</span> Get exclusive member-only deals</div>
            <div className="auth-feature"><span>📦</span> Free shipping on orders over $49</div>
            <div className="auth-feature"><span>🔄</span> Easy 30-day returns</div>
          </div>
        </div>
      </div>

      <div className="auth-form-side">
        <div className="auth-form-container">
          <Link to="/" className="auth-brand">
            <span className="auth-brand-text">ShopHub</span>
          </Link>

          <div className="auth-form-header">
            <h1>Create Account</h1>
            <p>Fill in your details to get started</p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label htmlFor="signup-name">Full Name</label>
              <div className="input-wrap">
                <span className="input-icon">👤</span>
                <input
                  id="signup-name"
                  type="text"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  autoComplete="name"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="signup-email">Email Address</label>
              <div className="input-wrap">
                <span className="input-icon">✉️</span>
                <input
                  id="signup-email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="signup-password">Password</label>
              <div className="input-wrap">
                <span className="input-icon">🔒</span>
                <input
                  id="signup-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Min 6 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  className="input-toggle"
                  onClick={() => setShowPassword((p) => !p)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? "🙈" : "👁️"}
                </button>
              </div>
            </div>

            {error && <p className="auth-error">{error}</p>}

            <button className="btn-primary auth-submit" type="submit" disabled={loading}>
              {loading ? "Creating account..." : "Create Account →"}
            </button>

            <p className="auth-terms">
              By creating an account, you agree to our <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>.
            </p>
          </form>

          <div className="auth-divider">
            <span>or</span>
          </div>

          <div className="auth-social-row">
            <button type="button" className="auth-social-btn">
              <span>G</span> Google
            </button>
            <button type="button" className="auth-social-btn">
              <span>f</span> Facebook
            </button>
          </div>

          <p className="auth-switch">
            Already have an account? <Link to="/login" className="auth-switch-link">Sign in →</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
