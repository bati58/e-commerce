import { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import apiClient from "../utils/apiClient.js";
import { useAuth } from "../state/AuthContext.jsx";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await apiClient.post("/users/login", { email, password });
      login(res.data);
      const redirectTo = location.state?.from?.pathname || "/";
      navigate(redirectTo);
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-layout">
      <div className="auth-visual">
        <div className="auth-visual-content">
          <div className="auth-visual-icon">🛍️</div>
          <h2>Welcome Back</h2>
          <p>Sign in to access your orders, wishlist, and personalized recommendations.</p>
          <div className="auth-visual-features">
            <div className="auth-feature"><span>🚚</span> Track your orders in real-time</div>
            <div className="auth-feature"><span>❤️</span> Save items to your wishlist</div>
            <div className="auth-feature"><span>⚡</span> Faster checkout experience</div>
          </div>
        </div>
      </div>

      <div className="auth-form-side">
        <div className="auth-form-container">
          <Link to="/" className="auth-brand">
            <span className="auth-brand-text">ShopHub</span>
          </Link>

          <div className="auth-form-header">
            <h1>Sign In</h1>
            <p>Enter your credentials to access your account</p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label htmlFor="login-email">Email Address</label>
              <div className="input-wrap">
                <span className="input-icon">✉️</span>
                <input
                  id="login-email"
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
              <div className="form-label-row">
                <label htmlFor="login-password">Password</label>
                <button type="button" className="auth-link-btn">Forgot password?</button>
              </div>
              <div className="input-wrap">
                <span className="input-icon">🔒</span>
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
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
              {loading ? "Signing in..." : "Sign In →"}
            </button>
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
            Don&apos;t have an account? <Link to="/signup" className="auth-switch-link">Create one free →</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
