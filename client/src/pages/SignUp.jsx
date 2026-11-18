import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import {
  Briefcase,
  Eye,
  EyeOff,
  AlertCircle,
  ArrowLeft,
  Lock,
  Mail,
  User,
  CheckSquare
} from 'lucide-react';

export default function SignUp() {
  const { register } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeTerms: false,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Password strength calculation
  const calculateStrength = (pwd) => {
    let score = 0;
    if (pwd.length >= 6) score += 25;
    if (pwd.length >= 10) score += 25;
    if (/[A-Z]/.test(pwd)) score += 25;
    if (/[0-9]/.test(pwd) || /[^A-Za-z0-9]/.test(pwd)) score += 25;
    return score;
  };

  const pwdStrength = calculateStrength(formData.password);

  const getStrengthColor = (score) => {
    if (score <= 25) return '#ef4444';
    if (score <= 50) return '#f59e0b';
    if (score <= 75) return '#3b82f6';
    return '#10b981';
  };

  const getStrengthText = (score) => {
    if (score === 0) return '';
    if (score <= 25) return 'Weak (use letters, numbers, symbols)';
    if (score <= 50) return 'Fair';
    if (score <= 75) return 'Good';
    return 'Strong';
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // 1. Required fields
    if (!formData.firstName.trim()) {
      setError('Please enter your first name.');
      return;
    }
    if (!formData.lastName.trim()) {
      setError('Please enter your last name.');
      return;
    }

    // 2. Valid email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      setError('Please provide a valid email address.');
      return;
    }

    // 3. Password strength (minimum 6 characters)
    if (!formData.password || formData.password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    // 4. Passwords must match
    if (formData.password !== formData.confirmPassword) {
      setError('Password and Confirm Password do not match.');
      return;
    }

    // 5. Terms must be accepted
    if (!formData.agreeTerms) {
      setError('You must accept the Terms and Conditions to proceed.');
      return;
    }

    setLoading(true);
    try {
      const res = await register({
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        email: formData.email.trim(),
        password: formData.password,
        confirmPassword: formData.confirmPassword
      });

      if (res.success) {
        addToast('Account created successfully! Welcome to Job Web Scraper.', 'success');
        // Redirect to Dashboard immediately after registration (Requirement 24)
        navigate('/dashboard', { replace: true });
      } else {
        setError(res.message || 'Registration failed.');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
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
            maxWidth: '520px',
            width: '100%',
            backgroundColor: 'white',
            borderRadius: '1rem',
            border: '1px solid var(--slate-200)',
            boxShadow: 'var(--shadow-lg)',
            padding: '2.25rem',
            animation: 'fadeIn 0.25s ease-out',
          }}
        >
          <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--slate-900)', marginBottom: '0.35rem' }}>
              Create an Account
            </h1>
            <p style={{ color: 'var(--slate-600)', fontSize: '0.925rem' }}>
              Join Job Web Scraper to search, track, and save real job listings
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

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
            {/* First Name & Last Name */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div>
                <label htmlFor="signupFirstName" style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: 'var(--slate-700)', marginBottom: '0.35rem' }}>
                  First Name
                </label>
                <div className="search-field">
                  <User className="search-field-icon" size={18} />
                  <input
                    id="signupFirstName"
                    type="text"
                    name="firstName"
                    required
                    placeholder="Shreya"
                    value={formData.firstName}
                    onChange={handleChange}
                    className="search-field-input"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="signupLastName" style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: 'var(--slate-700)', marginBottom: '0.35rem' }}>
                  Last Name
                </label>
                <div className="search-field">
                  <User className="search-field-icon" size={18} />
                  <input
                    id="signupLastName"
                    type="text"
                    name="lastName"
                    required
                    placeholder="Antony"
                    value={formData.lastName}
                    onChange={handleChange}
                    className="search-field-input"
                  />
                </div>
              </div>
            </div>

            {/* Email Address */}
            <div>
              <label htmlFor="signupEmail" style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: 'var(--slate-700)', marginBottom: '0.35rem' }}>
                Email Address
              </label>
              <div className="search-field">
                <Mail className="search-field-icon" size={18} />
                <input
                  id="signupEmail"
                  type="email"
                  name="email"
                  required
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
              <label htmlFor="signupPassword" style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: 'var(--slate-700)', marginBottom: '0.35rem' }}>
                Password
              </label>
              <div className="search-field">
                <Lock className="search-field-icon" size={18} />
                <input
                  id="signupPassword"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  required
                  placeholder="Create a password (min. 6 chars)"
                  value={formData.password}
                  onChange={handleChange}
                  className="search-field-input"
                  style={{ paddingRight: '2.5rem' }}
                  autoComplete="new-password"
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

              {/* Password Strength Indicator */}
              {formData.password && (
                <div style={{ marginTop: '0.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--slate-500)', marginBottom: '0.25rem' }}>
                    <span>Password Strength:</span>
                    <span style={{ fontWeight: 600, color: getStrengthColor(pwdStrength) }}>
                      {getStrengthText(pwdStrength)}
                    </span>
                  </div>
                  <div style={{ height: '4px', width: '100%', backgroundColor: 'var(--slate-200)', borderRadius: '2px', overflow: 'hidden' }}>
                    <div
                      style={{
                        height: '100%',
                        width: `${pwdStrength}%`,
                        backgroundColor: getStrengthColor(pwdStrength),
                        transition: 'width 0.3s ease',
                      }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label htmlFor="signupConfirmPassword" style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: 'var(--slate-700)', marginBottom: '0.35rem' }}>
                Confirm Password
              </label>
              <div className="search-field">
                <Lock className="search-field-icon" size={18} />
                <input
                  id="signupConfirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  required
                  placeholder="Repeat your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="search-field-input"
                  style={{ paddingRight: '2.5rem' }}
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  style={{
                    position: 'absolute',
                    right: '0.85rem',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: 'var(--slate-400)',
                  }}
                  title={showConfirmPassword ? 'Hide password' : 'Show password'}
                  aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                >
                  {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Terms and Conditions Checkbox */}
            <div style={{ marginTop: '0.25rem' }}>
              <label style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', fontSize: '0.85rem', color: 'var(--slate-700)', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  name="agreeTerms"
                  checked={formData.agreeTerms}
                  onChange={handleChange}
                  style={{ marginTop: '0.2rem', accentColor: 'var(--primary-600)', cursor: 'pointer' }}
                  required
                />
                <span>
                  I agree to the <Link to="/about" style={{ color: 'var(--primary-600)', fontWeight: 600 }}>Terms of Service</Link> and Privacy Policy of Job Web Scraper.
                </span>
              </label>
            </div>

            {/* Create Account Button */}
            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary btn-lg"
              style={{ width: '100%', marginTop: '0.5rem' }}
            >
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          {/* Footer link */}
          <p style={{ textAlign: 'center', fontSize: '0.875rem', color: 'var(--slate-600)', marginTop: '1.5rem' }}>
            Already have an account?{' '}
            <Link to="/signin" style={{ color: 'var(--primary-600)', fontWeight: 600 }}>
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
