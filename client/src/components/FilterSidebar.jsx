import React from 'react';
import { SlidersHorizontal, RotateCcw, Check, CheckSquare } from 'lucide-react';

export default function FilterSidebar({
  filters,
  onChange,
  onApply,
  onClear,
}) {
  const LOCATIONS = [
    { label: 'All Cities', value: '' },
    { label: 'Chennai', value: 'Chennai' },
    { label: 'Bangalore', value: 'Bangalore' },
    { label: 'Mumbai', value: 'Mumbai' },
    { label: 'Hyderabad', value: 'Hyderabad' },
    { label: 'Delhi', value: 'Delhi' },
  ];

  const JOB_TYPES = [
    { label: 'All Job Types', value: '' },
    { label: 'Full-time', value: 'Full-time' },
    { label: 'Part-time', value: 'Part-time' },
    { label: 'Internship', value: 'Internship' },
    { label: 'Contract', value: 'Contract' },
  ];

  const WORK_MODES = [
    { label: 'All Work Modes', value: '' },
    { label: 'Remote', value: 'Remote' },
    { label: 'Hybrid', value: 'Hybrid' },
    { label: 'On-site', value: 'On-site' },
  ];

  const EXPERIENCES = [
    { label: 'Any Experience', value: '' },
    { label: 'Freshers / 0–1', value: '0-1' },
    { label: '1–3 years', value: '1-3' },
    { label: '3–5 years', value: '3-5' },
    { label: '5+ years', value: '5+' },
  ];

  const SALARIES = [
    { label: 'Any Salary', value: '' },
    { label: '0–3 LPA', value: '0-3' },
    { label: '3–6 LPA', value: '3-6' },
    { label: '6–10 LPA', value: '6-10' },
    { label: '10+ LPA', value: '10+' },
  ];

  const DATE_POSTED = [
    { label: 'Any Time', value: '' },
    { label: 'Today', value: 'today' },
    { label: 'Last 3 days', value: '3' },
    { label: 'Last 7 days', value: '7' },
    { label: 'Last 30 days', value: '30' },
  ];

  return (
    <div className="filter-card">
      <div className="filter-header">
        <div className="filter-title">
          <SlidersHorizontal size={18} />
          <span>Filters</span>
        </div>
        <button
          type="button"
          onClick={onClear}
          className="btn btn-secondary btn-sm"
          style={{ fontSize: '0.785rem', padding: '0.3rem 0.6rem' }}
          title="Reset all secondary filters"
        >
          <RotateCcw size={13} />
          <span>Clear All</span>
        </button>
      </div>

      {/* Source Filter (Adzuna is only provider) */}
      <div className="filter-section">
        <h4 className="filter-section-title">Source</h4>
        <label className="filter-option-label" style={{ cursor: 'default' }}>
          <input
            type="checkbox"
            checked={true}
            readOnly
            style={{ accentColor: 'var(--primary-600)' }}
          />
          <span style={{ fontWeight: 600 }}>Adzuna (Official Provider)</span>
        </label>
      </div>

      {/* Location Filter */}
      <div className="filter-section">
        <h4 className="filter-section-title">Location</h4>
        {LOCATIONS.map((loc) => (
          <label key={loc.value || 'all-loc'} className="filter-option-label">
            <input
              type="radio"
              name="locationFilter"
              value={loc.value}
              checked={(filters.location || '') === loc.value}
              onChange={() => onChange('location', loc.value)}
            />
            <span>{loc.label}</span>
          </label>
        ))}
      </div>

      {/* Job Type Filter */}
      <div className="filter-section">
        <h4 className="filter-section-title">Job Type</h4>
        {JOB_TYPES.map((type) => (
          <label key={type.value || 'all-types'} className="filter-option-label">
            <input
              type="radio"
              name="jobTypeFilter"
              value={type.value}
              checked={(filters.jobType || '') === type.value}
              onChange={() => onChange('jobType', type.value)}
            />
            <span>{type.label}</span>
          </label>
        ))}
      </div>

      {/* Work Mode Filter */}
      <div className="filter-section">
        <h4 className="filter-section-title">Work Mode</h4>
        {WORK_MODES.map((mode) => (
          <label key={mode.value || 'all-modes'} className="filter-option-label">
            <input
              type="radio"
              name="workModeFilter"
              value={mode.value}
              checked={(filters.workMode || '') === mode.value}
              onChange={() => onChange('workMode', mode.value)}
            />
            <span>{mode.label}</span>
          </label>
        ))}
      </div>

      {/* Experience Filter */}
      <div className="filter-section">
        <h4 className="filter-section-title">Experience</h4>
        {EXPERIENCES.map((exp) => (
          <label key={exp.value || 'all-exp'} className="filter-option-label">
            <input
              type="radio"
              name="experienceFilter"
              value={exp.value}
              checked={(filters.experience || '') === exp.value}
              onChange={() => onChange('experience', exp.value)}
            />
            <span>{exp.label}</span>
          </label>
        ))}
      </div>

      {/* Salary Filter */}
      <div className="filter-section">
        <h4 className="filter-section-title">Salary Range</h4>
        {SALARIES.map((sal) => (
          <label key={sal.value || 'all-sal'} className="filter-option-label">
            <input
              type="radio"
              name="salaryFilter"
              value={sal.value}
              checked={(filters.salary || '') === sal.value}
              onChange={() => onChange('salary', sal.value)}
            />
            <span>{sal.label}</span>
          </label>
        ))}
      </div>

      {/* Date Posted Filter */}
      <div className="filter-section" style={{ borderBottom: 'none', marginBottom: '0.75rem' }}>
        <h4 className="filter-section-title">Date Posted</h4>
        {DATE_POSTED.map((dp) => (
          <label key={dp.value || 'all-dates'} className="filter-option-label">
            <input
              type="radio"
              name="datePostedFilter"
              value={dp.value}
              checked={(filters.datePosted || '') === dp.value}
              onChange={() => onChange('datePosted', dp.value)}
            />
            <span>{dp.label}</span>
          </label>
        ))}
      </div>

      {/* Buttons */}
      <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1.25rem' }}>
        <button
          type="button"
          onClick={onApply}
          className="btn btn-primary"
          style={{ flex: 1, padding: '0.6rem 0.75rem' }}
        >
          <Check size={16} />
          <span>Apply Filters</span>
        </button>
        <button
          type="button"
          onClick={onClear}
          className="btn btn-secondary"
          style={{ padding: '0.6rem 0.75rem' }}
        >
          Clear
        </button>
      </div>
    </div>
  );
}
