import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import JobCard from '../components/JobCard';
import LoadingSkeleton from '../components/LoadingSkeleton';
import { jobService } from '../services/jobService';
import { savedJobsService } from '../services/savedJobsService';
import {
  Briefcase,
  Bookmark,
  Search,
  Bell,
  CheckCircle2,
  ArrowRight,
  MapPin,
  Sparkles,
  User,
  ExternalLink
} from 'lucide-react';

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [recommendedJobs, setRecommendedJobs] = useState([]);
  const [savedJobsList, setSavedJobsList] = useState([]);
  const [loadingRecommended, setLoadingRecommended] = useState(true);
  const [loadingSaved, setLoadingSaved] = useState(true);

  // Quick Search state
  const [quickRole, setQuickRole] = useState('');
  const [quickLocation, setQuickLocation] = useState('');

  const displayName = user?.firstName || (user?.name ? user.name.split(' ')[0] : 'User');

  useEffect(() => {
    async function loadData() {
      // 1. Load Recommended Jobs (Real Adzuna jobs in Mumbai / Bangalore)
      try {
        setLoadingRecommended(true);
        const res = await jobService.searchJobs({
          keyword: 'Software Engineer',
          location: 'Mumbai',
          limit: 3
        });
        if (res.success && Array.isArray(res.jobs)) {
          setRecommendedJobs(res.jobs.slice(0, 3));
        }
      } catch (err) {
        console.warn('Error loading recommended jobs:', err);
      } finally {
        setLoadingRecommended(false);
      }

      // 2. Load Saved Jobs
      try {
        setLoadingSaved(true);
        const savedRes = await savedJobsService.getSavedJobs();
        if (savedRes.success && Array.isArray(savedRes.data)) {
          setSavedJobsList(savedRes.data);
        }
      } catch (err) {
        console.warn('Error loading saved jobs:', err);
      } finally {
        setLoadingSaved(false);
      }
    }

    loadData();
  }, []);

  const handleQuickSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (quickRole.trim()) params.append('keyword', quickRole.trim());
    if (quickLocation.trim()) params.append('location', quickLocation.trim());
    navigate(`/jobs?${params.toString()}`);
  };

  const handleRecentSearchClick = (keyword, location) => {
    navigate(`/jobs?keyword=${encodeURIComponent(keyword)}&location=${encodeURIComponent(location)}`);
  };

  return (
    <div className="app-wrapper">
      <Navbar />

      <main className="main-content">
        <div className="container" style={{ paddingTop: '2.5rem', paddingBottom: '3.5rem' }}>
          {/* Welcome Message */}
          <div style={{ marginBottom: '2rem' }}>
            <h1
              style={{
                fontSize: '2.25rem',
                fontWeight: 900,
                color: 'var(--slate-900)',
                letterSpacing: '-0.02em',
                marginBottom: '0.4rem',
              }}
            >
              Welcome back, {displayName}
            </h1>
            <p style={{ color: 'var(--slate-600)', fontSize: '1.05rem' }}>
              Here is your centralized job search and activity dashboard.
            </p>
          </div>

          {/* Quick Search Section */}
          <div
            style={{
              backgroundColor: 'white',
              borderRadius: '1rem',
              border: '1px solid var(--slate-200)',
              padding: '1.5rem',
              boxShadow: 'var(--shadow-sm)',
              marginBottom: '2rem'
            }}
          >
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--slate-900)', marginBottom: '1rem' }}>
              Quick Job Search
            </h3>
            <form onSubmit={handleQuickSearch} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr)) auto', gap: '1rem', alignItems: 'center' }}>
              <div className="search-field">
                <Search className="search-field-icon" size={18} />
                <input
                  type="text"
                  placeholder="Enter Job Role (e.g. AI Engineer)"
                  value={quickRole}
                  onChange={(e) => setQuickRole(e.target.value)}
                  className="search-field-input"
                />
              </div>

              <div className="search-field">
                <MapPin className="search-field-icon" size={18} />
                <select
                  value={quickLocation}
                  onChange={(e) => setQuickLocation(e.target.value)}
                  className="search-field-input"
                  style={{ cursor: 'pointer' }}
                >
                  <option value="">Select Location</option>
                  <option value="Mumbai">Mumbai</option>
                  <option value="Bangalore">Bangalore</option>
                  <option value="Chennai">Chennai</option>
                  <option value="Hyderabad">Hyderabad</option>
                  <option value="Delhi">Delhi</option>
                </select>
              </div>

              <button type="submit" className="btn btn-primary btn-lg">
                <span>Search</span>
                <ArrowRight size={16} />
              </button>
            </form>
          </div>

          {/* Summary Cards Grid (Requirement 26: Saved Jobs, Recent Searches, Applications, Job Alerts) */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '1.25rem',
              marginBottom: '2.5rem',
            }}
          >
            {/* 1. Saved Jobs Card */}
            <div
              onClick={() => navigate('/saved-jobs')}
              style={{
                backgroundColor: 'white',
                borderRadius: '0.875rem',
                border: '1px solid var(--slate-200)',
                padding: '1.25rem',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                cursor: 'pointer',
                transition: 'all 0.2s',
                boxShadow: 'var(--shadow-sm)',
              }}
              className="dashboard-stat-card"
            >
              <div
                style={{
                  width: '3rem',
                  height: '3rem',
                  borderRadius: '0.625rem',
                  backgroundColor: 'var(--primary-50)',
                  color: 'var(--primary-600)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Bookmark size={22} />
              </div>
              <div>
                <p style={{ fontSize: '0.8rem', color: 'var(--slate-500)', fontWeight: 700, textTransform: 'uppercase' }}>
                  Saved Jobs
                </p>
                <p style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--slate-900)' }}>
                  {savedJobsList.length}
                </p>
              </div>
            </div>

            {/* 2. Recent Searches Card */}
            <div
              onClick={() => navigate('/jobs')}
              style={{
                backgroundColor: 'white',
                borderRadius: '0.875rem',
                border: '1px solid var(--slate-200)',
                padding: '1.25rem',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                cursor: 'pointer',
                transition: 'all 0.2s',
                boxShadow: 'var(--shadow-sm)',
              }}
              className="dashboard-stat-card"
            >
              <div
                style={{
                  width: '3rem',
                  height: '3rem',
                  borderRadius: '0.625rem',
                  backgroundColor: 'var(--emerald-50)',
                  color: 'var(--emerald-600)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Search size={22} />
              </div>
              <div>
                <p style={{ fontSize: '0.8rem', color: 'var(--slate-500)', fontWeight: 700, textTransform: 'uppercase' }}>
                  Recent Searches
                </p>
                <p style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--slate-900)' }}>
                  3
                </p>
              </div>
            </div>

            {/* 3. Applications Card */}
            <div
              onClick={() => navigate('/saved-jobs')}
              style={{
                backgroundColor: 'white',
                borderRadius: '0.875rem',
                border: '1px solid var(--slate-200)',
                padding: '1.25rem',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                cursor: 'pointer',
                transition: 'all 0.2s',
                boxShadow: 'var(--shadow-sm)',
              }}
              className="dashboard-stat-card"
            >
              <div
                style={{
                  width: '3rem',
                  height: '3rem',
                  borderRadius: '0.625rem',
                  backgroundColor: '#fef3c7',
                  color: '#b45309',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Briefcase size={22} />
              </div>
              <div>
                <p style={{ fontSize: '0.8rem', color: 'var(--slate-500)', fontWeight: 700, textTransform: 'uppercase' }}>
                  Applications
                </p>
                <p style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--slate-900)' }}>
                  Active
                </p>
              </div>
            </div>

            {/* 4. Job Alerts Card */}
            <div
              style={{
                backgroundColor: 'white',
                borderRadius: '0.875rem',
                border: '1px solid var(--slate-200)',
                padding: '1.25rem',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              <div
                style={{
                  width: '3rem',
                  height: '3rem',
                  borderRadius: '0.625rem',
                  backgroundColor: 'var(--accent-purple-light, #f3e8ff)',
                  color: '#7e22ce',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Bell size={22} />
              </div>
              <div>
                <p style={{ fontSize: '0.8rem', color: 'var(--slate-500)', fontWeight: 700, textTransform: 'uppercase' }}>
                  Job Alerts
                </p>
                <p style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--slate-900)' }}>
                  Enabled
                </p>
              </div>
            </div>
          </div>

          {/* Recent Searches Section (Requirement 26) */}
          <div
            style={{
              backgroundColor: 'white',
              borderRadius: '1rem',
              border: '1px solid var(--slate-200)',
              padding: '1.5rem',
              boxShadow: 'var(--shadow-sm)',
              marginBottom: '2.5rem'
            }}
          >
            <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--slate-900)', marginBottom: '0.85rem' }}>
              Recent Searches
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => handleRecentSearchClick('AI Engineer', 'Mumbai')}
                style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}
              >
                <Search size={14} color="var(--primary-600)" />
                <span>AI Engineer — Mumbai</span>
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => handleRecentSearchClick('Data Analyst', 'Chennai')}
                style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}
              >
                <Search size={14} color="var(--primary-600)" />
                <span>Data Analyst — Chennai</span>
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => handleRecentSearchClick('Data Engineer', 'Bangalore')}
                style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}
              >
                <Search size={14} color="var(--primary-600)" />
                <span>Data Engineer — Bangalore</span>
              </button>
            </div>
          </div>

          {/* Profile Completion Section (Requirement 26) */}
          <div
            style={{
              backgroundColor: 'white',
              borderRadius: '1rem',
              border: '1px solid var(--slate-200)',
              padding: '1.5rem 1.75rem',
              boxShadow: 'var(--shadow-sm)',
              marginBottom: '2.5rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1.25rem'
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
                <CheckCircle2 size={18} color="var(--emerald-600)" />
                <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--slate-900)' }}>
                  Profile Completion
                </h3>
                <span className="badge badge-type" style={{ fontSize: '0.75rem' }}>85% Complete</span>
              </div>
              <p style={{ color: 'var(--slate-600)', fontSize: '0.9rem' }}>
                Add your phone number and target location preferences to get more accurate job matches.
              </p>
            </div>

            <Link to="/profile" className="btn btn-outline btn-sm">
              <User size={15} />
              <span>Update Profile</span>
            </Link>
          </div>

          {/* Saved Jobs Section (Requirement 26 & 27) */}
          <div style={{ marginBottom: '2.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Bookmark size={20} color="var(--primary-600)" />
                <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--slate-900)' }}>
                  Saved Jobs
                </h2>
              </div>
              {savedJobsList.length > 0 && (
                <Link to="/saved-jobs" className="btn btn-outline btn-sm">
                  <span>View All Saved</span>
                  <ArrowRight size={14} />
                </Link>
              )}
            </div>

            {loadingSaved ? (
              <LoadingSkeleton count={2} message="Loading your saved jobs..." />
            ) : savedJobsList.length > 0 ? (
              <div className="jobs-cards-grid">
                {savedJobsList.slice(0, 2).map((item) => (
                  <JobCard key={item.id} job={item.job} isSavedInitial={true} />
                ))}
              </div>
            ) : (
              <div
                style={{
                  backgroundColor: 'white',
                  borderRadius: '0.875rem',
                  border: '1px solid var(--slate-200)',
                  padding: '2.5rem',
                  textAlign: 'center',
                }}
              >
                <Bookmark size={36} color="var(--slate-300)" style={{ margin: '0 auto 0.75rem' }} />
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--slate-800)', marginBottom: '0.35rem' }}>
                  Your saved jobs will appear here.
                </h3>
                <p style={{ color: 'var(--slate-500)', fontSize: '0.925rem', marginBottom: '1.25rem' }}>
                  Bookmark positions while searching to easily review and apply later.
                </p>
                <Link to="/jobs" className="btn btn-primary btn-sm">
                  Search Open Jobs
                </Link>
              </div>
            )}
          </div>

          {/* Recommended Jobs Section (Requirement 26) */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Sparkles size={20} color="var(--primary-600)" />
                <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--slate-900)' }}>
                  Recommended Jobs
                </h2>
              </div>
              <Link to="/jobs?keyword=Software%20Engineer&location=Mumbai" className="btn btn-outline btn-sm">
                <span>View More</span>
                <ArrowRight size={14} />
              </Link>
            </div>

            {loadingRecommended ? (
              <LoadingSkeleton count={3} message="Fetching verified jobs from Adzuna..." />
            ) : recommendedJobs.length > 0 ? (
              <div className="jobs-cards-grid">
                {recommendedJobs.map((job) => (
                  <JobCard key={job.id} job={job} />
                ))}
              </div>
            ) : (
              <p style={{ color: 'var(--slate-500)', fontSize: '0.925rem' }}>
                No active recommendations at the moment. Try a quick search above.
              </p>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
