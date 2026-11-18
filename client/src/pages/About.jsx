import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import {
  Briefcase,
  Target,
  Cpu,
  Layers,
  ShieldCheck,
  Zap,
  Globe2,
  CheckCircle2
} from 'lucide-react';

export default function About() {
  return (
    <div className="app-wrapper">
      <Navbar />

      <main className="main-content">
        <div className="container" style={{ paddingTop: '3rem', paddingBottom: '4rem', maxWidth: '880px' }}>
          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <div
              style={{
                width: '3.5rem',
                height: '3.5rem',
                borderRadius: '0.75rem',
                backgroundColor: 'var(--primary-50)',
                color: 'var(--primary-600)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.25rem',
              }}
            >
              <Briefcase size={28} />
            </div>
            <h1 style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--slate-900)', marginBottom: '0.75rem' }}>
              About JOB WEB SCRAPER
            </h1>
            <p style={{ color: 'var(--slate-600)', fontSize: '1.15rem', maxWidth: '640px', margin: '0 auto' }}>
              A professional job aggregation platform designed for precise discovery, verified postings, and seamless career navigation.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
            {/* Section 1: What is Job Web Scraper */}
            <div style={{ backgroundColor: 'white', borderRadius: '1rem', border: '1px solid var(--slate-200)', padding: '2rem', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
                <Target size={22} color="var(--primary-600)" />
                <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--slate-900)' }}>
                  What is Job Web Scraper?
                </h2>
              </div>
              <p style={{ color: 'var(--slate-700)', lineHeight: '1.7', fontSize: '1rem' }}>
                <strong>JOB WEB SCRAPER</strong> is an independent, production-grade job aggregation web application that consolidates active employment opportunities across India's top metropolitan centers. Rather than navigating dozens of disparate portals and outdated company career sites, candidates can search, filter, and review authentic listings through one unified, responsive interface.
              </p>
            </div>

            {/* Section 2: Why it was created */}
            <div style={{ backgroundColor: 'white', borderRadius: '1rem', border: '1px solid var(--slate-200)', padding: '2rem', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
                <ShieldCheck size={22} color="var(--emerald-600)" />
                <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--slate-900)' }}>
                  Why It Was Created
                </h2>
              </div>
              <p style={{ color: 'var(--slate-700)', lineHeight: '1.7', fontSize: '1rem', marginBottom: '1rem' }}>
                Job seekers regularly experience three major frustrations with conventional boards:
              </p>
              <ul style={{ paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', color: 'var(--slate-700)', lineHeight: '1.6' }}>
                <li><strong>Location Mismatches:</strong> Searching for Mumbai frequently surfaces jobs hundreds of kilometers away in other states.</li>
                <li><strong>Fabricated or Outdated Postings:</strong> Generic aggregators often list zombie vacancies or synthetic data.</li>
                <li><strong>Cluttered Interfaces:</strong> Invasive ads, paywalls, and repetitive accounts hinder direct applications.</li>
              </ul>
              <p style={{ color: 'var(--slate-700)', lineHeight: '1.7', fontSize: '1rem', marginTop: '1rem' }}>
                Job Web Scraper was created to solve these challenges with strict city boundary filtering, verified data feeds, and zero mock placeholders.
              </p>
            </div>

            {/* Section 3: How it Works & Technology Used */}
            <div style={{ backgroundColor: 'white', borderRadius: '1rem', border: '1px solid var(--slate-200)', padding: '2rem', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
                <Cpu size={22} color="var(--primary-600)" />
                <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--slate-900)' }}>
                  Technology Stack
                </h2>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginTop: '1rem' }}>
                <div style={{ padding: '1rem', backgroundColor: 'var(--slate-50)', borderRadius: '0.5rem', border: '1px solid var(--slate-200)' }}>
                  <h4 style={{ fontWeight: 700, color: 'var(--slate-900)', marginBottom: '0.25rem' }}>React 18 + Vite</h4>
                  <p style={{ fontSize: '0.875rem', color: 'var(--slate-600)' }}>Fast responsive client, dynamic URL query synchronization, and accessible state management.</p>
                </div>
                <div style={{ padding: '1rem', backgroundColor: 'var(--slate-50)', borderRadius: '0.5rem', border: '1px solid var(--slate-200)' }}>
                  <h4 style={{ fontWeight: 700, color: 'var(--slate-900)', marginBottom: '0.25rem' }}>Node.js & Express</h4>
                  <p style={{ fontSize: '0.875rem', color: 'var(--slate-600)' }}>Secure backend handling server-side credential isolation, rate limiting, and request normalization.</p>
                </div>
                <div style={{ padding: '1rem', backgroundColor: 'var(--slate-50)', borderRadius: '0.5rem', border: '1px solid var(--slate-200)' }}>
                  <h4 style={{ fontWeight: 700, color: 'var(--slate-900)', marginBottom: '0.25rem' }}>JWT & Bcrypt</h4>
                  <p style={{ fontSize: '0.875rem', color: 'var(--slate-600)' }}>Cryptographic password hashing and stateless token authentication for saved bookmarks and profile.</p>
                </div>
              </div>
            </div>

            {/* Section 4: Adzuna API Integration & UiPath Automation */}
            <div style={{ backgroundColor: 'white', borderRadius: '1rem', border: '1px solid var(--slate-200)', padding: '2rem', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
                <Globe2 size={22} color="var(--primary-600)" />
                <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--slate-900)' }}>
                  Adzuna API & UiPath Automation
                </h2>
              </div>
              <p style={{ color: 'var(--slate-700)', lineHeight: '1.7', fontSize: '1rem', marginBottom: '1rem' }}>
                <strong>Adzuna API Integration:</strong> Adzuna is the sole external job data provider powering our search pipeline. Our backend authenticates with Adzuna's official India index (`/jobs/in/search`), pulling authentic, time-stamped listings. API keys remain strictly server-side inside environment variables.
              </p>
              <p style={{ color: 'var(--slate-700)', lineHeight: '1.7', fontSize: '1rem' }}>
                <strong>UiPath Automation Support:</strong> The system architecture is designed to integrate cleanly with Robotic Process Automation (RPA) workflows. Automated bots built in UiPath can interact with the backend API or query endpoints to extract structured job metrics, monitor hiring trends across target cities, and trigger automated alerts.
              </p>
            </div>

            {/* Section 5: Main Benefits */}
            <div style={{ backgroundColor: 'white', borderRadius: '1rem', border: '1px solid var(--slate-200)', padding: '2rem', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.25rem' }}>
                <Zap size={22} color="#b45309" />
                <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--slate-900)' }}>
                  Main Benefits
                </h2>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                  <CheckCircle2 size={18} color="var(--emerald-600)" style={{ flexShrink: 0, marginTop: '0.2rem' }} />
                  <div>
                    <h4 style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--slate-900)' }}>No Fake Listings</h4>
                    <p style={{ fontSize: '0.85rem', color: 'var(--slate-600)' }}>Only real postings from authorized employers.</p>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                  <CheckCircle2 size={18} color="var(--emerald-600)" style={{ flexShrink: 0, marginTop: '0.2rem' }} />
                  <div>
                    <h4 style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--slate-900)' }}>Precise Metro Matching</h4>
                    <p style={{ fontSize: '0.85rem', color: 'var(--slate-600)' }}>Strict location boundary checks for top 5 cities.</p>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                  <CheckCircle2 size={18} color="var(--emerald-600)" style={{ flexShrink: 0, marginTop: '0.2rem' }} />
                  <div>
                    <h4 style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--slate-900)' }}>Direct Original Links</h4>
                    <p style={{ fontSize: '0.85rem', color: 'var(--slate-600)' }}>Jump straight to the company portal to apply.</p>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                  <CheckCircle2 size={18} color="var(--emerald-600)" style={{ flexShrink: 0, marginTop: '0.2rem' }} />
                  <div>
                    <h4 style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--slate-900)' }}>Full-Featured Dashboard</h4>
                    <p style={{ fontSize: '0.85rem', color: 'var(--slate-600)' }}>Save jobs, monitor searches, and manage your profile.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
