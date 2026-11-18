import React, { useState } from 'react';
import { X, ExternalLink, CheckCircle, Briefcase, Building2 } from 'lucide-react';
import { applicationService } from '../services/applicationService';
import { useToast } from '../context/ToastContext';
import { getJobUrl, isValidJobUrl } from '../services/jobUrl';

export default function ApplyModal({ job, isOpen, onClose, onApplicationAdded }) {
  const [status, setStatus] = useState('Applied');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { addToast } = useToast();
  const applicationUrl = getJobUrl(job);
  const canApply = isValidJobUrl(applicationUrl);

  if (!isOpen || !job) return null;

  const handleOpenSourceAndTrack = async (e) => {
    e.preventDefault();
    if (!canApply) {
      addToast('Application link unavailable for this job.', 'error');
      return;
    }
    setSubmitting(true);

    try {
      // 1. Save to applications tracker
      await applicationService.createApplication({
        jobId: job.id,
        jobTitle: job.title,
        company: job.company,
        source: job.source || 'Aggregated Portal',
        status: status,
        notes: notes || `Applied via ${job.source || 'Job Web Scraper'} to ${job.company}`,
      });

      addToast(`Application tracked for ${job.title} at ${job.company}!`, 'success');

      if (onApplicationAdded) {
        onApplicationAdded();
      }

      // 2. Open genuine job URL in new window if available
      if (canApply) {
        window.open(applicationUrl, '_blank', 'noopener,noreferrer');
      }

      onClose();
    } catch (err) {
      addToast('Could not save application to tracker.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(15, 23, 42, 0.65)',
        backdropFilter: 'blur(4px)',
        zIndex: 150,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.5rem',
      }}
    >
      <div
        style={{
          backgroundColor: 'white',
          borderRadius: '1rem',
          maxWidth: '520px',
          width: '100%',
          boxShadow: 'var(--shadow-xl)',
          overflow: 'hidden',
          animation: 'fadeIn 0.2s ease-out',
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: '1.25rem 1.5rem',
            borderBottom: '1px solid var(--slate-200)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Briefcase size={20} color="var(--primary-600)" />
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--slate-900)' }}>
              Apply & Track Opportunity
            </h3>
          </div>
          <button
            onClick={onClose}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--slate-400)' }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleOpenSourceAndTrack} style={{ padding: '1.5rem' }}>
          <div style={{ marginBottom: '1.25rem' }}>
            <p style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--slate-900)' }}>
              {job.title}
            </p>
            <p style={{ fontSize: '0.9rem', color: 'var(--slate-600)', marginTop: '0.2rem' }}>
              {job.company} • {job.location}
            </p>
          </div>

          {/* Status Selection */}
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--slate-700)', marginBottom: '0.4rem' }}>
              Initial Status in Tracker
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="search-field-input"
              style={{ paddingLeft: '1rem' }}
            >
              <option value="Applied">Applied</option>
              <option value="Under Review">Under Review</option>
              <option value="Interview">Interview</option>
              <option value="Selected">Selected</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>

          {/* Personal Notes */}
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--slate-700)', marginBottom: '0.4rem' }}>
              Application Notes (Optional)
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Applied via official portal, tailored resume v2, recruiter outreach..."
              className="search-field-input"
              style={{ paddingLeft: '1rem', resize: 'vertical' }}
            />
          </div>

          {/* Actions */}
          {!canApply && (
            <p style={{ color: 'var(--slate-600)', fontSize: '0.85rem', marginBottom: '1rem' }}>
              Application link unavailable for this job.
            </p>
          )}
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
            <button
              type="button"
              onClick={onClose}
              className="btn btn-secondary"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={submitting || !canApply}
              className="btn btn-primary"
            >
              <span>Apply & Add to Tracker</span>
              <ExternalLink size={16} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

