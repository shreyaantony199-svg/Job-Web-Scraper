import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { jobService } from '../services/jobService';
import { savedJobsService } from '../services/savedJobsService';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';
import {
  ArrowLeft,
  MapPin,
  Briefcase,
  IndianRupee,
  Clock,
  ExternalLink,
  Bookmark,
  Building2,
  Calendar,
  AlertCircle,
  Share2
} from 'lucide-react';

export default function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToast } = useToast();
  const { isAuthenticated } = useAuth();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isSaved, setIsSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function loadJobDetails() {
      setLoading(true);
      setError(null);
      try {
        const response = await jobService.getJobById(id);
        if (response.success && response.data) {
          setJob(response.data);

          if (isAuthenticated) {
            try {
              const savedRes = await savedJobsService.getSavedJobs();
              if (savedRes.success && Array.isArray(savedRes.data)) {
                const found = savedRes.data.some((s) => s.jobId === String(response.data.id));
                setIsSaved(found);
              }
            } catch {
              // Ignore
            }
          }
        } else {
          setError('Job listing not found or no longer available.');
        }
      } catch {
        setError('Unable to load jobs right now. Please try again in a moment.');
      } finally {
        setLoading(false);
      }
    }

    loadJobDetails();
  }, [id, isAuthenticated]);

  const handleToggleSave = async () => {
    if (!isAuthenticated) {
      addToast('Please sign in to save jobs.', 'error');
      return;
    }

    setSaving(true);
    try {
      if (isSaved) {
        await savedJobsService.removeSavedJob(job.id);
        setIsSaved(false);
        addToast('Job removed from saved list.', 'info');
      } else {
        await savedJobsService.saveJob(job);
        setIsSaved(true);
        addToast('Job saved to your bookmarks!', 'success');
      }
    } catch {
      addToast('Could not update saved job.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      addToast('Job link copied to clipboard!', 'info');
    }
  };

  if (loading) {
    return (
      <div className="app-wrapper">
        <Navbar />
        <main className="main-content">
          <div className="container" style={{ paddingTop: '4rem', textAlign: 'center' }}>
            <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" style={{ margin: '0 auto 1rem' }} />
            <p style={{ color: 'var(--slate-600)', fontWeight: 600 }}>Loading job details...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="app-wrapper">
        <Navbar />
        <main className="main-content">
          <div className="container" style={{ paddingTop: '3rem', maxWidth: '600px', textAlign: 'center' }}>
            <AlertCircle size={48} color="var(--rose-600)" style={{ margin: '0 auto 1rem' }} />
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--slate-900)', marginBottom: '0.5rem' }}>
              Listing Unavailable
            </h2>
            <p style={{ color: 'var(--slate-600)', marginBottom: '1.5rem' }}>
              {error || 'The job you are looking for does not exist or has expired.'}
            </p>
            <Link to="/jobs" className="btn btn-primary">
              <ArrowLeft size={16} />
              <span>Back to Job Search</span>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const originalJobUrl = job.originalUrl || job.sourceUrl || '';
  const hasValidUrl = originalJobUrl && (originalJobUrl.startsWith('http://') || originalJobUrl.startsWith('https://'));

  return (
    <div className="app-wrapper">
      <Navbar />

      <main className="main-content">
        <div className="container" style={{ paddingTop: '2rem', paddingBottom: '3rem', maxWidth: '960px' }}>
          {/* Back button */}
          <div style={{ marginBottom: '1.5rem' }}>
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="btn btn-secondary btn-sm"
            >
              <ArrowLeft size={16} />
              <span>Back to Results</span>
            </button>
          </div>

          {/* Job Overview Card */}
          <div
            style={{
              backgroundColor: 'white',
              borderRadius: '1rem',
              border: '1px solid var(--slate-200)',
              padding: '2rem',
              boxShadow: 'var(--shadow-sm)',
              marginBottom: '2rem',
            }}
          >
            <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start', flexWrap: 'wrap' }}>
              <img
                src={job.companyLogo || `https://ui-avatars.com/api/?name=${encodeURIComponent(job.company || 'CO')}&background=0284c7&color=ffffff`}
                alt={job.company}
                style={{
                  width: '4.5rem',
                  height: '4.5rem',
                  borderRadius: '0.75rem',
                  objectFit: 'cover',
                  border: '1px solid var(--slate-200)',
                }}
              />

              <div style={{ flex: 1, minWidth: '280px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
                  <span className="badge badge-source">
                    {job.source || 'Adzuna'}
                  </span>
                  <span style={{ fontSize: '0.825rem', color: 'var(--slate-400)' }}>
                    Posted {job.postedDate || 'recently'}
                  </span>
                </div>

                <h1 style={{ fontSize: '1.85rem', fontWeight: 800, color: 'var(--slate-900)', lineHeight: 1.25, marginBottom: '0.35rem' }}>
                  {job.title}
                </h1>

                <p style={{ fontSize: '1.15rem', fontWeight: 600, color: 'var(--slate-700)', marginBottom: '1.25rem' }}>
                  {job.company}
                </p>

                {/* Badges list */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                  <span className="badge badge-location" style={{ fontSize: '0.85rem', padding: '0.35rem 0.75rem' }}>
                    <MapPin size={15} />
                    {job.location}
                  </span>

                  <span className="badge badge-salary" style={{ fontSize: '0.85rem', padding: '0.35rem 0.75rem' }}>
                    <IndianRupee size={15} />
                    {job.salary || 'Salary not disclosed'}
                  </span>

                  <span className="badge badge-type" style={{ fontSize: '0.85rem', padding: '0.35rem 0.75rem' }}>
                    <Briefcase size={15} />
                    {job.jobType || 'Full-time'}
                  </span>

                  <span className="badge badge-mode" style={{ fontSize: '0.85rem', padding: '0.35rem 0.75rem' }}>
                    {job.workMode || 'On-site'}
                  </span>

                  <span className="badge badge-location" style={{ fontSize: '0.85rem', padding: '0.35rem 0.75rem' }}>
                    <Clock size={15} />
                    {job.experience || 'Not specified'}
                  </span>
                </div>
              </div>

              {/* Action Buttons: Save Job & View Original Job */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', minWidth: '200px' }}>
                {hasValidUrl ? (
                  <a
                    href={originalJobUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-lg"
                    style={{ textDecoration: 'none', justifyContent: 'center' }}
                  >
                    <span>View Original Job</span>
                    <ExternalLink size={18} />
                  </a>
                ) : (
                  <button type="button" className="btn btn-secondary btn-lg" disabled style={{ width: '100%' }}>
                    Original link unavailable
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleToggleSave}
                  disabled={saving}
                  className={`btn ${isSaved ? 'btn-primary' : 'btn-secondary'} btn-lg`}
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  <Bookmark size={18} fill={isSaved ? 'currentColor' : 'none'} />
                  <span>{isSaved ? 'Saved' : 'Save Job'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleShare}
                  className="btn btn-secondary btn-sm"
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  <Share2 size={15} />
                  <span>Share Listing</span>
                </button>
              </div>
            </div>
          </div>

          {/* Job Details Card */}
          <div
            style={{
              backgroundColor: 'white',
              borderRadius: '1rem',
              border: '1px solid var(--slate-200)',
              padding: '2.25rem',
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            {/* Description */}
            <section style={{ marginBottom: '2.5rem' }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--slate-900)', marginBottom: '0.85rem' }}>
                Full Description
              </h2>
              <p style={{ color: 'var(--slate-700)', lineHeight: '1.75', fontSize: '0.975rem', whiteSpace: 'pre-line' }}>
                {job.description}
              </p>
            </section>

            {/* Skills */}
            {job.skills && job.skills.length > 0 && (
              <section style={{ marginBottom: '2.5rem' }}>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--slate-900)', marginBottom: '0.85rem' }}>
                  Identified Skills & Keywords
                </h2>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {job.skills.map((skill, i) => (
                    <span
                      key={i}
                      style={{
                        padding: '0.4rem 0.85rem',
                        backgroundColor: 'var(--slate-100)',
                        color: 'var(--slate-800)',
                        fontSize: '0.85rem',
                        fontWeight: 600,
                        borderRadius: '0.5rem',
                        border: '1px solid var(--slate-200)',
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {/* Bottom Actions Banner */}
            <div
              style={{
                borderTop: '1px solid var(--slate-200)',
                paddingTop: '1.75rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '1rem',
              }}
            >
              <div>
                <p style={{ fontSize: '0.875rem', color: 'var(--slate-600)' }}>
                  Data provided by <strong>Adzuna API</strong>.
                </p>
                <p style={{ fontSize: '0.8rem', color: 'var(--slate-400)' }}>
                  Apply directly on the employer or portal page.
                </p>
              </div>

              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button
                  type="button"
                  onClick={handleToggleSave}
                  disabled={saving}
                  className={`btn ${isSaved ? 'btn-primary' : 'btn-secondary'}`}
                >
                  <Bookmark size={16} fill={isSaved ? 'currentColor' : 'none'} />
                  <span>{isSaved ? 'Saved' : 'Save Job'}</span>
                </button>

                {hasValidUrl && (
                  <a
                    href={originalJobUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                    style={{ textDecoration: 'none' }}
                  >
                    <span>View Original Job</span>
                    <ExternalLink size={16} />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
