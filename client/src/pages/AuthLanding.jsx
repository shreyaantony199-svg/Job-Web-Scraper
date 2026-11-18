import React from 'react';
import { Link } from 'react-router-dom';
import {
  Briefcase,
  Search,
  MapPin,
  CheckCircle2,
  TrendingUp,
  ShieldCheck,
  Zap,
  ArrowRight,
  Layers,
  Sparkles
} from 'lucide-react';

export default function AuthLanding() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: '#f8fafc' }}>
      {/* Top Header */}
      <header
        style={{
          borderBottom: '1px solid var(--slate-200)',
          backgroundColor: 'rgba(255, 255, 255, 0.9)',
          backdropFilter: 'blur(8px)',
          position: 'sticky',
          top: 0,
          zIndex: 40,
        }}
      >
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '4.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div className="brand-icon-box">
              <Briefcase size={22} />
            </div>
            <span style={{ fontWeight: 800, fontSize: '1.35rem', color: 'var(--slate-900)' }}>
              Job Web Scraper
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <Link to="/signin" className="btn btn-secondary">
              Sign In
            </Link>
            <Link to="/signup" className="btn btn-primary">
              <span>Sign Up</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main style={{ flex: 1 }}>
        <section style={{ padding: '4.5rem 0 3.5rem', background: 'radial-gradient(ellipse at top, #eff6ff 0%, #f8fafc 70%)' }}>
          <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '3.5rem', alignItems: 'center' }}>
            {/* Hero Left Content */}
            <div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.4rem 0.85rem',
                  backgroundColor: 'var(--primary-50)',
                  border: '1px solid var(--primary-200)',
                  borderRadius: '2rem',
                  color: 'var(--primary-700)',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  marginBottom: '1.25rem',
                }}
              >
                <Sparkles size={16} />
                <span>Next-Generation Career Aggregation</span>
              </div>

              <h1
                style={{
                  fontSize: 'clamp(2.5rem, 5vw, 3.75rem)',
                  fontWeight: 800,
                  color: 'var(--slate-900)',
                  lineHeight: 1.15,
                  marginBottom: '1.25rem',
                }}
              >
                Job Web Scraper
              </h1>

              <p
                style={{
                  fontSize: '1.4rem',
                  fontWeight: 600,
                  color: 'var(--primary-700)',
                  marginBottom: '1.25rem',
                  fontFamily: 'var(--font-heading)'
                }}
              >
                “Find your next opportunity, all in one place.”
              </p>

              <p
                style={{
                  fontSize: '1.05rem',
                  color: 'var(--slate-600)',
                  lineHeight: 1.65,
                  maxWidth: '540px',
                  marginBottom: '2rem',
                }}
              >
                A unified job platform aggregating legitimate openings across top industry portals.
                Powered by intelligent role semantic matching, strict metro location verification, and built-in application lifecycle tracking.
              </p>

              {/* Call to Action Buttons */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '2.5rem' }}>
                <Link to="/signup" className="btn btn-primary btn-lg">
                  <span>Create Free Account</span>
                  <ArrowRight size={18} />
                </Link>
                <Link to="/signin" className="btn btn-secondary btn-lg">
                  Sign In to Dashboard
                </Link>
              </div>

              {/* Value Props Pills */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', fontSize: '0.875rem', color: 'var(--slate-700)', fontWeight: 500 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <CheckCircle2 size={18} color="var(--emerald-600)" />
                  <span>Verified job sources</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <CheckCircle2 size={18} color="var(--emerald-600)" />
                  <span>Precise location matching</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <CheckCircle2 size={18} color="var(--emerald-600)" />
                  <span>No duplicate listings</span>
                </div>
              </div>
            </div>

            {/* Hero Right Visual Graphic */}
            <div style={{ position: 'relative' }}>
              <div
                style={{
                  backgroundColor: 'white',
                  borderRadius: '1.25rem',
                  border: '1px solid var(--slate-200)',
                  boxShadow: 'var(--shadow-xl)',
                  padding: '1.75rem',
                  position: 'relative',
                  zIndex: 2,
                }}
              >
                {/* Visual Header Mock */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--slate-100)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#ef4444' }} />
                    <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#f59e0b' }} />
                    <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#10b981' }} />
                  </div>
                  <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--slate-400)' }}>Live Search Engine</span>
                </div>

                {/* Search Bar Illustration */}
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.75rem',
                    backgroundColor: 'var(--slate-50)',
                    padding: '1rem',
                    borderRadius: '0.75rem',
                    border: '1px solid var(--slate-200)',
                    marginBottom: '1.25rem',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--slate-800)', fontSize: '0.9rem', fontWeight: 600 }}>
                    <Search size={16} color="var(--primary-600)" />
                    <span>Role: AI Engineer</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--slate-800)', fontSize: '0.9rem', fontWeight: 600 }}>
                    <MapPin size={16} color="var(--rose-600)" />
                    <span>Location: Mumbai, Maharashtra</span>
                  </div>
                </div>

                {/* Sample Card Previews */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <div
                    style={{
                      padding: '0.85rem',
                      borderRadius: '0.625rem',
                      border: '1px solid var(--primary-100)',
                      backgroundColor: 'var(--primary-50)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    <div>
                      <p style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--slate-900)' }}>AI Engineer (Generative AI)</p>
                      <p style={{ fontSize: '0.8rem', color: 'var(--slate-600)' }}>Remote • Generative AI • Product Engineering</p>
                    </div>
                    <span className="badge badge-source" style={{ fontSize: '0.75rem' }}>Adzuna</span>
                  </div>

                  <div
                    style={{
                      padding: '0.85rem',
                      borderRadius: '0.625rem',
                      border: '1px solid var(--slate-200)',
                      backgroundColor: 'white',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    <div>
                      <p style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--slate-900)' }}>Data Engineer</p>
                      <p style={{ fontSize: '0.8rem', color: 'var(--slate-600)' }}>Product team • Chennai • Hybrid</p>
                    </div>
                    <span className="badge badge-source" style={{ fontSize: '0.75rem' }}>Adzuna</span>
                  </div>
                </div>
              </div>

              {/* Background ambient gradient glow */}
              <div
                style={{
                  position: 'absolute',
                  inset: '-10px',
                  background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.2), rgba(2, 132, 199, 0.2))',
                  borderRadius: '1.5rem',
                  filter: 'blur(20px)',
                  zIndex: 1,
                }}
              />
            </div>
          </div>
        </section>

        {/* Feature Highlights Grid */}
        <section style={{ padding: '4rem 0', backgroundColor: 'white', borderTop: '1px solid var(--slate-200)' }}>
          <div className="container">
            <div style={{ textAlign: 'center', maxWidth: '650px', margin: '0 auto 3rem' }}>
              <h2 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--slate-900)', marginBottom: '0.75rem' }}>
                Engineered for Serious Job Seekers
              </h2>
              <p style={{ color: 'var(--slate-600)', fontSize: '1rem' }}>
                Stop jumping between dozens of tabs. Discover verified opportunities with accurate location filtering and application management.
              </p>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                gap: '1.75rem',
              }}
            >
              {/* Feature 1 */}
              <div style={{ padding: '1.75rem', borderRadius: '0.875rem', border: '1px solid var(--slate-200)', backgroundColor: 'var(--slate-50)' }}>
                <div style={{ width: '3rem', height: '3rem', borderRadius: '0.625rem', backgroundColor: 'var(--primary-100)', color: 'var(--primary-700)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
                  <Layers size={24} />
                </div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--slate-900)', marginBottom: '0.5rem' }}>
                  Multi-Source Aggregation
                </h3>
                <p style={{ color: 'var(--slate-600)', fontSize: '0.9rem', lineHeight: '1.55' }}>
                  Consolidates active listings from top authorized feeds and job APIs into one clean, normalized dashboard.
                </p>
              </div>

              {/* Feature 2 */}
              <div style={{ padding: '1.75rem', borderRadius: '0.875rem', border: '1px solid var(--slate-200)', backgroundColor: 'var(--slate-50)' }}>
                <div style={{ width: '3rem', height: '3rem', borderRadius: '0.625rem', backgroundColor: 'var(--emerald-50)', color: 'var(--emerald-600)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
                  <MapPin size={24} />
                </div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--slate-900)', marginBottom: '0.5rem' }}>
                  Strict Location Matching
                </h3>
                <p style={{ color: 'var(--slate-600)', fontSize: '0.9rem', lineHeight: '1.55' }}>
                  Searches for Mumbai strictly return Mumbai opportunities; Chennai returns Chennai. No mixed or mismatched cities.
                </p>
              </div>

              {/* Feature 3 */}
              <div style={{ padding: '1.75rem', borderRadius: '0.875rem', border: '1px solid var(--slate-200)', backgroundColor: 'var(--slate-50)' }}>
                <div style={{ width: '3rem', height: '3rem', borderRadius: '0.625rem', backgroundColor: '#fef3c7', color: '#b45309', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
                  <Zap size={24} />
                </div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--slate-900)', marginBottom: '0.5rem' }}>
                  Role Semantic Intelligence
                </h3>
                <p style={{ color: 'var(--slate-600)', fontSize: '0.9rem', lineHeight: '1.55' }}>
                  Searching for AI Engineer intelligently recognizes Machine Learning, GenAI, and Deep Learning positions.
                </p>
              </div>

              {/* Feature 4 */}
              <div style={{ padding: '1.75rem', borderRadius: '0.875rem', border: '1px solid var(--slate-200)', backgroundColor: 'var(--slate-50)' }}>
                <div style={{ width: '3rem', height: '3rem', borderRadius: '0.625rem', backgroundColor: 'var(--primary-100)', color: 'var(--primary-700)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
                  <ShieldCheck size={24} />
                </div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--slate-900)', marginBottom: '0.5rem' }}>
                  Application Tracker
                </h3>
                <p style={{ color: 'var(--slate-600)', fontSize: '0.9rem', lineHeight: '1.55' }}>
                  Track applied positions across review, interview, and offer stages with personalized notes and bookmarks.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid var(--slate-200)', backgroundColor: 'white', padding: '1.5rem 0', textAlign: 'center', fontSize: '0.85rem', color: 'var(--slate-500)' }}>
        <p>© {new Date().getFullYear()} Job Web Scraper. Find your next opportunity, all in one place.</p>
      </footer>
    </div>
  );
}

