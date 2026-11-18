import React from 'react';
import { SearchX, RotateCcw } from 'lucide-react';

export default function EmptyState({
  keyword = '',
  location = '',
  onClearFilters
}) {
  const queryDesc = keyword && location
    ? `${keyword} in ${location}`
    : (keyword ? keyword : (location ? `jobs in ${location}` : 'your search criteria'));

  return (
    <div
      style={{
        padding: '3.5rem 2rem',
        backgroundColor: 'white',
        borderRadius: '1rem',
        border: '1px solid var(--slate-200)',
        boxShadow: 'var(--shadow-sm)',
        textAlign: 'center',
        maxWidth: '640px',
        margin: '1.5rem auto'
      }}
    >
      <div
        style={{
          width: '4rem',
          height: '4rem',
          borderRadius: '50%',
          backgroundColor: 'var(--slate-100)',
          color: 'var(--slate-500)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 1.25rem'
        }}
      >
        <SearchX size={32} />
      </div>

      <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--slate-900)', marginBottom: '0.5rem' }}>
        No jobs available right now
      </h2>

      <p style={{ color: 'var(--slate-600)', fontSize: '1rem', marginBottom: '1.5rem' }}>
        We couldn't find jobs matching: <strong>{queryDesc}</strong>.
      </p>

      <div
        style={{
          backgroundColor: 'var(--slate-50)',
          border: '1px solid var(--slate-200)',
          borderRadius: '0.75rem',
          padding: '1.25rem 1.5rem',
          textAlign: 'left',
          marginBottom: '2rem',
          fontSize: '0.9rem',
          color: 'var(--slate-700)'
        }}
      >
        <p style={{ fontWeight: 700, marginBottom: '0.5rem', color: 'var(--slate-900)' }}>
          Suggestions to find opportunities:
        </p>
        <ul style={{ paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
          <li>Try a different job title or broader keywords</li>
          <li>Try another supported location (Mumbai, Bangalore, Chennai, Hyderabad, Delhi)</li>
          <li>Remove or broaden some secondary filters (work mode, salary, job type)</li>
        </ul>
      </div>

      {onClearFilters && (
        <button
          type="button"
          onClick={onClearFilters}
          className="btn btn-primary btn-lg"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
        >
          <RotateCcw size={16} />
          <span>Clear Filters</span>
        </button>
      )}
    </div>
  );
}
