import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SearchBar from '../components/SearchBar';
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
  Sparkles,
  SlidersHorizontal,
  ExternalLink,
  Building,
  Target
} from 'lucide-react';

export default function Landing() {
  const navigate = useNavigate();

  const handleSearch = ({ role, location }) => {
    const params = new URLSearchParams();
    if (role) params.append('keyword', role);
    if (location) params.append('location', location);
    navigate(`/jobs?${params.toString()}`);
  };

  const steps = [
    { num: '01', title: 'Enter Job Role', desc: 'Type any title, skill or keyword — from AI Engineer to UiPath Developer.' },
    { num: '02', title: 'Select Location', desc: 'Choose from supported hubs: Mumbai, Bangalore, Chennai, Hyderabad, Delhi.' },
    { num: '03', title: 'Search Real Jobs', desc: 'Query live postings directly from Adzuna API with zero fake listings.' },
    { num: '04', title: 'Filter Intelligently', desc: 'Refine by Work Mode (Remote/Hybrid/On-site), Job Type, Experience & Salary.' },
    { num: '05', title: 'Compare Positions', desc: 'Inspect salaries, skills, experience requirements, and posting dates.' },
    { num: '06', title: 'View Original Job', desc: 'Open direct authentic application links on original company portals.' }
  ];

  const cityHubs = [
    { name: 'Mumbai', role: 'AI Engineer', state: 'Maharashtra', tag: 'Financial & Tech Hub' },
    { name: 'Bangalore', role: 'Python Developer', state: 'Karnataka', tag: 'Silicon Valley of India' },
    { name: 'Chennai', role: 'Data Analyst', state: 'Tamil Nadu', tag: 'SaaS & Enterprise Hub' },
    { name: 'Hyderabad', role: 'Software Developer', state: 'Telangana', tag: 'Cloud & Tech Cyberabad' },
    { name: 'Delhi', role: 'Cybersecurity Analyst', state: 'Delhi NCR', tag: 'Capital & Innovation Region' },
  ];

  return (
    <div className="app-wrapper">
      <Navbar />

      <main className="main-content">
        {/* ========================================================================= */}
        {/* HERO SECTION */}
        {/* ========================================================================= */}
        <section style={{ padding: '4rem 0 3.5rem', background: 'radial-gradient(ellipse at top, #eff6ff 0%, #f8fafc 70%)' }}>
          <div className="container" style={{ maxWidth: '1100px', textAlign: 'center' }}>
            {/* Pill */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.45rem 1rem',
                backgroundColor: 'var(--primary-50)',
                border: '1px solid var(--primary-200)',
                borderRadius: '2rem',
                color: 'var(--primary-700)',
                fontSize: '0.875rem',
                fontWeight: 600,
                marginBottom: '1.5rem',
              }}
            >
              <Sparkles size={16} />
              <span>Official Adzuna-Powered Job Aggregation</span>
            </div>

            {/* Headline */}
            <h1
              style={{
                fontSize: 'clamp(2.5rem, 5vw, 3.75rem)',
                fontWeight: 900,
                color: 'var(--slate-900)',
                lineHeight: 1.15,
                letterSpacing: '-0.025em',
                marginBottom: '1.25rem',
              }}
            >
              Find the right job. Build your future.
            </h1>

            {/* Subheading */}
            <p
              style={{
                fontSize: 'clamp(1.1rem, 2vw, 1.35rem)',
                color: 'var(--slate-600)',
                lineHeight: 1.6,
                maxWidth: '780px',
                margin: '0 auto 2.5rem',
                fontWeight: 500,
              }}
            >
              Search real job opportunities by role and location from a single professional platform.
            </p>

            {/* Main Search Component */}
            <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'left' }}>
              <SearchBar onSearch={handleSearch} showQuickTags={true} />
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* HOW IT WORKS SECTION (Requirement 30) */}
        {/* ========================================================================= */}
        <section id="how-it-works" style={{ padding: '4.5rem 0', backgroundColor: 'white', borderTop: '1px solid var(--slate-200)' }}>
          <div className="container">
            <div style={{ textAlign: 'center', maxWidth: '650px', margin: '0 auto 3.5rem' }}>
              <h2 style={{ fontSize: '2.15rem', fontWeight: 800, color: 'var(--slate-900)', marginBottom: '0.75rem' }}>
                How It Works
              </h2>
              <p style={{ color: 'var(--slate-600)', fontSize: '1.05rem', lineHeight: '1.5' }}>
                Our transparent 6-step search and verification flow connects you directly to genuine job listings.
              </p>
            </div>

            {/* Process Diagram Grid */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '1.75rem',
              }}
            >
              {steps.map((st, i) => (
                <div
                  key={i}
                  style={{
                    backgroundColor: 'var(--slate-50)',
                    border: '1px solid var(--slate-200)',
                    borderRadius: '1rem',
                    padding: '2rem 1.75rem',
                    position: 'relative',
                    transition: 'transform 0.2s, box-shadow 0.2s',
                  }}
                  className="process-card"
                >
                  <div
                    style={{
                      fontSize: '1.75rem',
                      fontWeight: 900,
                      color: 'var(--primary-600)',
                      fontFamily: 'var(--font-heading)',
                      marginBottom: '0.75rem',
                    }}
                  >
                    {st.num}
                  </div>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--slate-900)', marginBottom: '0.5rem' }}>
                    {st.title}
                  </h3>
                  <p style={{ color: 'var(--slate-600)', fontSize: '0.925rem', lineHeight: '1.6' }}>
                    {st.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SUPPORTED HUBS SECTION (Requirement 7) */}
        {/* ========================================================================= */}
        <section style={{ padding: '4rem 0', backgroundColor: '#f8fafc', borderTop: '1px solid var(--slate-200)' }}>
          <div className="container">
            <div style={{ textAlign: 'center', maxWidth: '650px', margin: '0 auto 3rem' }}>
              <h2 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--slate-900)', marginBottom: '0.75rem' }}>
                Supported Technology Hubs
              </h2>
              <p style={{ color: 'var(--slate-600)', fontSize: '1rem' }}>
                Focused coverage on India’s top 5 career epicenters with strict metro verification.
              </p>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '1.25rem',
              }}
            >
              {cityHubs.map((hub) => (
                <div
                  key={hub.name}
                  onClick={() => navigate(`/jobs?keyword=${encodeURIComponent(hub.role)}&location=${encodeURIComponent(hub.name)}`)}
                  style={{
                    backgroundColor: 'white',
                    borderRadius: '0.875rem',
                    border: '1px solid var(--slate-200)',
                    padding: '1.5rem',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    boxShadow: 'var(--shadow-sm)'
                  }}
                  className="city-hub-card"
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                    <MapPin size={18} color="var(--primary-600)" />
                    <span style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--slate-900)' }}>{hub.name}</span>
                  </div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--slate-500)', fontWeight: 600, marginBottom: '0.75rem' }}>
                    {hub.tag}
                  </p>
                  <span className="badge badge-source" style={{ fontSize: '0.75rem' }}>
                    Explore {hub.role} →
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* VALUE PROPOSITION SECTION */}
        {/* ========================================================================= */}
        <section style={{ padding: '4rem 0', backgroundColor: 'white', borderTop: '1px solid var(--slate-200)' }}>
          <div className="container">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
              <div style={{ padding: '1.5rem' }}>
                <div style={{ width: '3rem', height: '3rem', borderRadius: '0.75rem', backgroundColor: 'var(--primary-50)', color: 'var(--primary-600)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
                  <ShieldCheck size={24} />
                </div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--slate-900)', marginBottom: '0.5rem' }}>
                  Real Adzuna Jobs Only
                </h3>
                <p style={{ color: 'var(--slate-600)', fontSize: '0.925rem', lineHeight: '1.6' }}>
                  We never generate fake jobs, fake companies, or dummy salaries. If no jobs match your search, we tell you truthfully.
                </p>
              </div>

              <div style={{ padding: '1.5rem' }}>
                <div style={{ width: '3rem', height: '3rem', borderRadius: '0.75rem', backgroundColor: 'var(--emerald-50)', color: 'var(--emerald-600)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
                  <Target size={24} />
                </div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--slate-900)', marginBottom: '0.5rem' }}>
                  Strict Metro Matching
                </h3>
                <p style={{ color: 'var(--slate-600)', fontSize: '0.925rem', lineHeight: '1.6' }}>
                  Searching for Mumbai returns only Mumbai jobs. Bangalore returns Bangalore. No confusing cross-city mixups.
                </p>
              </div>

              <div style={{ padding: '1.5rem' }}>
                <div style={{ width: '3rem', height: '3rem', borderRadius: '0.75rem', backgroundColor: '#fef3c7', color: '#b45309', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
                  <ExternalLink size={24} />
                </div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--slate-900)', marginBottom: '0.5rem' }}>
                  Direct Original Links
                </h3>
                <p style={{ color: 'var(--slate-600)', fontSize: '0.925rem', lineHeight: '1.6' }}>
                  View genuine job postings directly on authentic employer portals through real Adzuna redirect URLs.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
