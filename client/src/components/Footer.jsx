import React from 'react';
import { Briefcase, Shield, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{ backgroundColor: 'white', borderTop: '1px solid var(--slate-200)', marginTop: 'auto' }}>
      <div className="container" style={{ padding: '3rem 1.5rem 2rem' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '2rem',
            marginBottom: '2.5rem',
          }}
        >
          {/* Brand Column */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
              <div
                style={{
                  width: '2rem',
                  height: '2rem',
                  background: 'linear-gradient(135deg, var(--primary-600), var(--accent-cyan))',
                  borderRadius: '0.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                }}
              >
                <Briefcase size={16} />
              </div>
              <span style={{ fontWeight: 800, fontSize: '1.15rem', color: 'var(--slate-900)' }}>
                JOB WEB SCRAPER
              </span>
            </div>
            <p style={{ fontSize: '0.875rem', color: 'var(--slate-600)', lineHeight: '1.6' }}>
              Find the right job. Build your future. Search real job opportunities by role and location from a single professional platform.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--slate-900)', marginBottom: '0.85rem' }}>
              Navigation
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.875rem', color: 'var(--slate-600)' }}>
              <li><Link to="/jobs">Search Jobs</Link></li>
              <li><Link to="/about">About Job Web Scraper</Link></li>
              <li><Link to="/how-it-works">How It Works</Link></li>
              <li><Link to="/dashboard">User Dashboard</Link></li>
              <li><Link to="/saved-jobs">Saved Jobs</Link></li>
            </ul>
          </div>

          {/* Supported Locations */}
          <div>
            <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--slate-900)', marginBottom: '0.85rem' }}>
              Supported Hubs
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.875rem', color: 'var(--slate-600)' }}>
              <li><Link to="/jobs?keyword=AI%20Engineer&location=Mumbai">Mumbai Jobs</Link></li>
              <li><Link to="/jobs?keyword=AI%20Engineer&location=Chennai">Chennai Jobs</Link></li>
              <li><Link to="/jobs?keyword=Python%20Developer&location=Bangalore">Bangalore Jobs</Link></li>
              <li><Link to="/jobs?keyword=Data%20Analyst&location=Hyderabad">Hyderabad Jobs</Link></li>
              <li><Link to="/jobs?keyword=Cybersecurity%20Analyst&location=Delhi">Delhi Jobs</Link></li>
            </ul>
          </div>

          {/* Verification & Data Provider */}
          <div>
            <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--slate-900)', marginBottom: '0.85rem' }}>
              Data Provider
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--slate-600)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <CheckCircle2 size={16} color="var(--emerald-600)" />
                <span>Powered exclusively by Adzuna API</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Shield size={16} color="var(--primary-600)" />
                <span>Zero fabricated jobs or mock listings</span>
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            borderTop: '1px solid var(--slate-200)',
            paddingTop: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
            fontSize: '0.825rem',
            color: 'var(--slate-500)',
          }}
        >
          <p>© {new Date().getFullYear()} JOB WEB SCRAPER. All rights reserved.</p>
          <p>Verified job aggregator for Indian technology hubs.</p>
        </div>
      </div>
    </footer>
  );
}
