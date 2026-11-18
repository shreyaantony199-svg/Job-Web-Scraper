import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Briefcase,
  Clock,
  IndianRupee,
  Bookmark,
  ExternalLink,
  Calendar
} from 'lucide-react';
import { savedJobsService } from '../services/savedJobsService';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';

export default function JobCard({
  job,
  isSavedInitial = false,
  onUnsave = null
}) {
  const [isSaved, setIsSaved] = useState(isSavedInitial);
  const [saving, setSaving] = useState(false);
  const { addToast } = useToast();
  const { isAuthenticated } = useAuth();

  const originalJobUrl = job.originalUrl || job.sourceUrl || '';
  const hasValidUrl = originalJobUrl && (originalJobUrl.startsWith('http://') || originalJobUrl.startsWith('https://'));

  const handleToggleSave = async (e) => {
    e.preventDefault();
    e.stopPropagation();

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
        if (onUnsave) onUnsave(job.id);
      } else {
        await savedJobsService.saveJob(job);
        setIsSaved(true);
        addToast('Job saved to your bookmarks!', 'success');
      }
    } catch (err) {
      addToast('Could not update saved job.', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="job-card">
      <div>
        {/* Card Header */}
        <div className="job-card-top">
          <img
            src={job.companyLogo || `https://ui-avatars.com/api/?name=${encodeURIComponent(job.company || 'CO')}&background=0284c7&color=ffffff`}
            alt={job.company}
            className="company-logo-img"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(job.company || 'CO')}&background=0284c7&color=ffffff`;
            }}
          />

          <div className="job-header-info">
            <Link to={`/jobs/${job.id}`} className="job-title-link">
              {job.title}
            </Link>
            <div className="job-company-name">
              {job.company}
            </div>
          </div>
        </div>

        {/* Metadata Badges */}
        <div className="job-card-badges">
          <span className="badge badge-location">
            <MapPin size={13} />
            {job.location}
          </span>

          <span className="badge badge-salary">
            <IndianRupee size={13} />
            {job.salary || 'Salary not disclosed'}
          </span>

          <span className="badge badge-type">
            <Briefcase size={13} />
            {job.jobType || 'Full-time'}
          </span>

          <span className="badge badge-mode">
            {job.workMode || 'On-site'}
          </span>

          <span className="badge badge-location">
            <Clock size={13} />
            {job.experience || 'Not specified'}
          </span>

          <span className="badge badge-source">
            Source: {job.source || 'Adzuna'}
          </span>
        </div>

        {/* Snippet */}
        <p className="job-description-snippet">
          {job.description}
        </p>

        {/* Skill tags */}
        {job.skills && job.skills.length > 0 && (
          <div className="job-skills-list">
            {job.skills.map((skill, index) => (
              <span key={index} className="skill-tag">
                {skill}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Card Footer */}
      <div className="job-card-footer">
        <div className="job-posted-time">
          <Calendar size={13} style={{ marginRight: '0.35rem', verticalAlign: 'middle' }} />
          <span>Posted {job.postedDate || 'recently'}</span>
        </div>

        <div className="job-card-actions">
          {/* Save / Saved Button */}
          <button
            type="button"
            className={`btn btn-sm ${isSaved ? 'btn-primary' : 'btn-secondary'}`}
            onClick={handleToggleSave}
            disabled={saving}
            title={isSaved ? 'Saved to bookmarks' : 'Save job'}
          >
            <Bookmark size={15} fill={isSaved ? 'currentColor' : 'none'} />
            <span>{isSaved ? 'Saved' : 'Save Job'}</span>
          </button>

          {/* View Job Button - Opens original Adzuna URL */}
          {hasValidUrl ? (
            <a
              href={originalJobUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline btn-sm"
              title="Open original job posting"
            >
              <span>View Job</span>
              <ExternalLink size={14} />
            </a>
          ) : (
            <button type="button" className="btn btn-secondary btn-sm" disabled title="Source URL unavailable">
              <span>Link Unavailable</span>
            </button>
          )}

          {/* Details Page Link */}
          <Link to={`/jobs/${job.id}`} className="btn btn-primary btn-sm">
            <span>Details</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
