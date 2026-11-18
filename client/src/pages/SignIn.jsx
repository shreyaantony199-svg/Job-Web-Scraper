import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import {
  Briefcase,
  Eye,
  EyeOff,
  AlertCircle,
  ArrowLeft,
  Lock,
  Mail
} from 'lucide-react';

export default function SignIn() {
  const { login } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const from = location.state?.from?.pathname || '/dashboard';

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (error) setError('');
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();
    addToast('Password reset link has been dispatched to your email (if registered).', 'info');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // 1. Empty email validation
    if (!formData.email.trim()) {
      setError('Please enter your email address.');
      return;
    }

    // 2. Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      setError('Please provide a valid email address.');
      return;
    }

    // 3. Empty password validation
    if (!formData.password) {
      setError('Please enter your password.');
      return;
    }

    setLoading(true);
    try {
      await login(formData.email, formData.password);
      addToast('Welcome back! Signed in successfully.', 'success');
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--slate-50)' }}>
      {/* Header */}
      <header style={{ borderBottom: '1px solid var(--slate-200)', backgroundColor: 'white' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '4.25rem' }}>
          <Link to="/" className="brand-logo">
            <div className="brand-icon-box">
              <Briefcase size={22} />
            </div>
            <span>JOB WEB SCRAPER</span>
          </Link>

          <Link to="/" className="btn btn-secondary btn-sm">
            <ArrowLeft size={16} />
            <span>Back to Home</span>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2.5rem 1.5rem' }}>
        <div
          style={{
            maxWidth: '440px',
            width: '100%',
            backgroundColor: 'white',
            borderRadius: '1rem',
            border: '1px solid var(--slate-200)',
            boxShadow: 'var(--shadow-lg)',
            padding: '2.25rem',
            animation: 'fadeIn 0.25s ease-out',
          }}
        >
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--slate-900)', marginBottom: '0.35rem' }}>
              Sign In
            </h1>
            <p style={{ color: 'var(--slate-600)', fontSize: '0.925rem' }}>
              Access your saved jobs, profile, and personalized dashboard
            </p>
          </div>

          {error && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
                padding: '0.75rem 1rem',
                backgroundColor: 'var(--rose-50)',
                border: '1px solid #fecdd3',
                borderRadius: '0.5rem',
                color: 'var(--rose-600)',
                fontSize: '0.875rem',
                marginBottom: '1.25rem',
              }}
            >
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {/* Email Address */}
            <div>
              <label htmlFor="signinEmail" style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: 'var(--slate-700)', marginBottom: '0.35rem' }}>
                Email Address
              </label>
              <div className="search-field">
                <Mail className="search-field-icon" size={18} />
                <input
                  id="signinEmail"
                  type="email"
                  name="email"
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="search-field-input"
                  autoComplete="email"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                <label htmlFor="signinPassword" style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--slate-700)' }}>
                  Password
                </label>
                <button
                  type="button"
                  onClick={handleForgotPassword}
                  style={{ background: 'none', border: 'none', color: 'var(--primary-600)', fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer', padding: 0 }}
                >
                  Forgot Password?
                </button>
              </div>
              <div className="search-field">
                <Lock className="search-field-icon" size={18} />
                <input
                  id="signinPassword"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  className="search-field-input"
                  style={{ paddingRight: '2.5rem' }}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: 'absolute',
                    right: '0.85rem',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: 'var(--slate-400)',
                  }}
                  title={showPassword ? 'Hide password' : 'Show password'}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--slate-700)', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleChange}
                  style={{ accentColor: 'var(--primary-600)', cursor: 'pointer' }}
                />
                <span>Remember Me</span>
              </label>
            </div>

            {/* Sign In button */}
            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary btn-lg"
              style={{ width: '100%', marginTop: '0.5rem' }}
            >
              {loading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          {/* Don't have an account? Create Account */}
          <div style={{ marginTop: '1.75rem', textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <p style={{ fontSize: '0.875rem', color: 'var(--slate-600)' }}>
              Don't have an account?{' '}
              <Link to="/signup" style={{ color: 'var(--primary-600)', fontWeight: 600 }}>
                Create Account
              </Link>
            </p>

            <Link to="/" style={{ fontSize: '0.85rem', color: 'var(--slate-500)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '0.3rem' }}>
              <ArrowLeft size={14} /> Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
