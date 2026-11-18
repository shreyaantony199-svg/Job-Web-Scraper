import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { savedJobsService } from '../services/savedJobsService';
import { useToast } from '../context/ToastContext';
import {
  Bookmark,
  MapPin,
  IndianRupee,
  Briefcase,
  Trash2,
  ExternalLink,
  ArrowRight,
  FolderOpen,
  Calendar
} from 'lucide-react';

export default function SavedJobs() {
  const [savedJobs, setSavedJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToast } = useToast();

  const loadSavedJobs = async () => {
    setLoading(true);
    try {
      const res = await savedJobsService.getSavedJobs();
      if (res.success && Array.isArray(res.data)) {
        setSavedJobs(res.data);
      }
    } catch {
      addToast('Could not load saved jobs.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSavedJobs();
  }, []);

  const handleRemoveSaved = async (savedId, jobId) => {
    try {
      await savedJobsService.removeSavedJob(jobId || savedId);
      setSavedJobs((prev) => prev.filter((item) => item.id !== savedId && item.jobId !== jobId));
      addToast('Job removed from saved list.', 'info');
    } catch {
      addToast('Failed to remove saved job.', 'error');
    }
  };

  return (
    <div className="app-wrapper">
      <Navbar />

      <main className="main-content">
        <div className="container" style={{ paddingTop: '2.5rem', paddingBottom: '3.5rem' }}>
          {/* Header */}
          <div style={{ marginBottom: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.35rem' }}>
              <Bookmark size={24} color="var(--primary-600)" />
              <h1 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--slate-900)' }}>
                Saved Jobs
              </h1>
            </div>
            <p style={{ color: 'var(--slate-600)', fontSize: '1rem' }}>
              Your bookmarked opportunities from Adzuna. Review and open original listings.
            </p>
          </div>

          {/* Content */}
          {loading ? (
            <div style={{ textAlign: 'center', padding: '4rem 0' }}>
              <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" style={{ margin: '0 auto 1rem' }} />
              <p style={{ color: 'var(--slate-600)' }}>Loading your saved opportunities...</p>
            </div>
          ) : savedJobs.length === 0 ? (
            /* Empty State */
            <div
              style={{
                backgroundColor: 'white',
                borderRadius: '1rem',
                border: '1px solid var(--slate-200)',
                padding: '4rem 2rem',
                textAlign: 'center',
                maxWidth: '600px',
                margin: '0 auto',
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              <div
                style={{
                  width: '4rem',
                  height: '4rem',
                  borderRadius: '50%',
                  backgroundColor: 'var(--slate-100)',
                  color: 'var(--slate-400)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1.25rem',
                }}
              >
                <FolderOpen size={32} />
              </div>

              <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--slate-900)', marginBottom: '0.5rem' }}>
                Your saved jobs will appear here.
              </h2>
              <p style={{ color: 'var(--slate-600)', fontSize: '1rem', marginBottom: '1.75rem' }}>
                Explore openings and click "Save Job" on any posting to bookmark it.
              </p>

              <Link to="/jobs" className="btn btn-primary btn-lg">
                <span>Explore Open Positions</span>
                <ArrowRight size={18} />
              </Link>
            </div>
          ) : (
            /* List of Saved Jobs */
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {savedJobs.map((item) => {
                const job = item.job || {};
                const originalUrl = job.originalUrl || job.sourceUrl || '';
                const hasValidUrl = originalUrl && (originalUrl.startsWith('http://') || originalUrl.startsWith('https://'));

                return (
                  <div
                    key={item.id}
                    style={{
                      backgroundColor: 'white',
                      borderRadius: '0.875rem',
                      border: '1px solid var(--slate-200)',
                      padding: '1.5rem',
                      boxShadow: 'var(--shadow-sm)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: '1.25rem',
                    }}
                  >
                    <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
                      <img
                        src={job.companyLogo || `https://ui-avatars.com/api/?name=${encodeURIComponent(job.company || 'CO')}&background=0284c7&color=ffffff`}
                        alt={job.company}
                        style={{
                          width: '3.5rem',
                          height: '3.5rem',
                          borderRadius: '0.625rem',
                          objectFit: 'cover',
                          border: '1px solid var(--slate-200)',
                        }}
                      />

                      <div>
                        {/* Job title */}
                        <Link
                          to={`/jobs/${job.id || item.jobId}`}
                          style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--slate-900)', display: 'block', marginBottom: '0.2rem' }}
                        >
                          {job.title}
                        </Link>

                        {/* Company */}
                        <p style={{ fontSize: '0.925rem', fontWeight: 600, color: 'var(--slate-700)', marginBottom: '0.45rem' }}>
                          {job.company}
                        </p>

                        {/* Metadata: Location, Salary, Source, Posted date */}
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
                          <span className="badge badge-location">
                            <MapPin size={13} />
                            {job.location}
                          </span>

                          <span className="badge badge-salary">
                            <IndianRupee size={13} />
                            {job.salary || 'Salary not disclosed'}
                          </span>

                          <span className="badge badge-source">
                            Source: {job.source || 'Adzuna'}
                          </span>

                          <span style={{ fontSize: '0.8rem', color: 'var(--slate-500)', display: 'inline-flex', alignItems: 'center', gap: '0.25rem', marginLeft: '0.25rem' }}>
                            <Calendar size={13} />
                            Posted {job.postedDate || 'recently'}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Actions: View Job & Remove */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      {hasValidUrl ? (
                        <a
                          href={originalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-outline btn-sm"
                          title="Open original posting"
                        >
                          <span>View Job</span>
                          <ExternalLink size={14} />
                        </a>
                      ) : (
                        <button type="button" className="btn btn-secondary btn-sm" disabled>
                          Link Unavailable
                        </button>
                      )}

                      <Link
                        to={`/jobs/${job.id || item.jobId}`}
                        className="btn btn-primary btn-sm"
                      >
                        <span>Details</span>
                      </Link>

                      <button
                        type="button"
                        onClick={() => handleRemoveSaved(item.id, item.jobId)}
                        className="btn btn-danger btn-sm"
                        title="Remove Saved Job"
                      >
                        <Trash2 size={15} />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
