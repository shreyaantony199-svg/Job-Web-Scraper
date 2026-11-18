import React, { useState, useRef, useEffect } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import {
  Briefcase,
  Search,
  Bookmark,
  User,
  Settings,
  LogOut,
  ChevronDown,
  Menu,
  X,
  Info,
  Layers
} from 'lucide-react';

export default function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const profileRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    addToast('You have been signed out successfully.', 'info');
    navigate('/');
  };

  const getInitials = (name) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map((n) => n[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();
  };

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        {/* Left: Brand Logo */}
        <Link to="/" className="brand-logo">
          <div className="brand-icon-box">
            <Briefcase size={22} />
          </div>
          <span>JOB WEB SCRAPER</span>
        </Link>

        {/* Center / Right: Navigation Links */}
        <div className="nav-desktop-container" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          {isAuthenticated ? (
            /* Authenticated Nav */
            <ul className="nav-links">
              <li>
                <NavLink
                  to="/jobs"
                  className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
                >
                  Jobs
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/dashboard"
                  className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
                >
                  Dashboard
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/saved-jobs"
                  className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
                >
                  Saved Jobs
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/about"
                  className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
                >
                  About
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/how-it-works"
                  className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
                >
                  How It Works
                </NavLink>
              </li>
            </ul>
          ) : (
            /* Logged Out Nav */
            <ul className="nav-links">
              <li>
                <NavLink
                  to="/jobs"
                  className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
                >
                  Jobs
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/about"
                  className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
                >
                  About
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/how-it-works"
                  className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
                >
                  How It Works
                </NavLink>
              </li>
              <li>
                <NavLink to="/signin" className="nav-link">
                  Sign In
                </NavLink>
              </li>
              <li>
                <NavLink to="/signup" className="btn btn-primary btn-sm">
                  Sign Up
                </NavLink>
              </li>
            </ul>
          )}

          {/* User Profile dropdown if authenticated */}
          {isAuthenticated && (
            <div className="nav-actions">
              <div ref={profileRef} className="user-menu-wrapper" style={{ position: 'relative' }}>
                <button
                  type="button"
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="user-menu-btn"
                  aria-expanded={profileOpen}
                >
                  <div className="user-avatar">
                    {getInitials(user?.name || user?.firstName)}
                  </div>
                  <span className="user-name-text">
                    {user?.firstName || user?.name?.split(' ')[0] || 'User'}
                  </span>
                  <ChevronDown size={15} color="var(--slate-400)" />
                </button>

                {profileOpen && (
                  <div className="dropdown-menu" style={{ position: 'absolute', right: 0, top: '100%', marginTop: '0.5rem', zIndex: 100 }}>
                    <div style={{ padding: '0.6rem 0.85rem' }}>
                      <p style={{ fontWeight: 700, fontSize: '0.925rem', color: 'var(--slate-900)' }}>
                        {user?.name || user?.firstName || 'User'}
                      </p>
                      <p style={{ fontSize: '0.8rem', color: 'var(--slate-500)', textOverflow: 'ellipsis', overflow: 'hidden' }}>
                        {user?.email || 'user@example.com'}
                      </p>
                    </div>

                    <div className="dropdown-divider" />

                    <Link
                      to="/dashboard"
                      className="dropdown-item"
                      onClick={() => setProfileOpen(false)}
                    >
                      <Layers size={16} color="var(--slate-500)" />
                      <span>Dashboard</span>
                    </Link>

                    <Link
                      to="/saved-jobs"
                      className="dropdown-item"
                      onClick={() => setProfileOpen(false)}
                    >
                      <Bookmark size={16} color="var(--slate-500)" />
                      <span>Saved Jobs</span>
                    </Link>

                    <Link
                      to="/profile"
                      className="dropdown-item"
                      onClick={() => setProfileOpen(false)}
                    >
                      <User size={16} color="var(--slate-500)" />
                      <span>Profile</span>
                    </Link>

                    <Link
                      to="/settings"
                      className="dropdown-item"
                      onClick={() => setProfileOpen(false)}
                    >
                      <Settings size={16} color="var(--slate-500)" />
                      <span>Settings</span>
                    </Link>

                    <div className="dropdown-divider" />

                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false);
                        handleLogout();
                      }}
                      className="dropdown-item"
                      style={{ color: 'var(--rose-600)', width: '100%', textAlign: 'left', border: 'none', background: 'none' }}
                    >
                      <LogOut size={16} color="var(--rose-600)" />
                      <span>Logout</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="mobile-menu-btn"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className="mobile-drawer"
          style={{
            backgroundColor: 'white',
            borderBottom: '1px solid var(--slate-200)',
            padding: '1rem 1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.6rem',
          }}
        >
          <NavLink
            to="/jobs"
            className="nav-link"
            onClick={() => setMobileMenuOpen(false)}
          >
            Jobs
          </NavLink>
          <NavLink
            to="/about"
            className="nav-link"
            onClick={() => setMobileMenuOpen(false)}
          >
            About
          </NavLink>
          <NavLink
            to="/how-it-works"
            className="nav-link"
            onClick={() => setMobileMenuOpen(false)}
          >
            How It Works
          </NavLink>

          {isAuthenticated ? (
            <>
              <NavLink
                to="/dashboard"
                className="nav-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                Dashboard
              </NavLink>
              <NavLink
                to="/saved-jobs"
                className="nav-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                Saved Jobs
              </NavLink>
              <NavLink
                to="/profile"
                className="nav-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                Profile
              </NavLink>
              <NavLink
                to="/settings"
                className="nav-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                Settings
              </NavLink>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleLogout();
                }}
                className="btn btn-secondary btn-sm"
                style={{ marginTop: '0.5rem', color: 'var(--rose-600)' }}
              >
                <LogOut size={16} /> Logout
              </button>
            </>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '0.5rem' }}>
              <Link
                to="/signin"
                className="btn btn-secondary btn-sm"
                onClick={() => setMobileMenuOpen(false)}
              >
                Sign In
              </Link>
              <Link
                to="/signup"
                className="btn btn-primary btn-sm"
                onClick={() => setMobileMenuOpen(false)}
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
