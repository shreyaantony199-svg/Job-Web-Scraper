import React from 'react';
import { AlertCircle, RotateCcw } from 'lucide-react';

export default function ErrorState({ onRetry }) {
  return (
    <div
      style={{
        padding: '3rem 2rem',
        backgroundColor: 'white',
        borderRadius: '1rem',
        border: '1px solid #fecdd3',
        boxShadow: 'var(--shadow-sm)',
        textAlign: 'center',
        maxWidth: '560px',
        margin: '1.5rem auto'
      }}
    >
      <div
        style={{
          width: '3.5rem',
          height: '3.5rem',
          borderRadius: '50%',
          backgroundColor: 'var(--rose-50)',
          color: 'var(--rose-600)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 1.25rem'
        }}
      >
        <AlertCircle size={28} />
      </div>

      <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--slate-900)', marginBottom: '0.5rem' }}>
        Unable to load jobs right now.
      </h2>

      <p style={{ color: 'var(--slate-600)', fontSize: '0.975rem', marginBottom: '1.75rem' }}>
        Please try again in a moment.
      </p>

      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="btn btn-primary"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
        >
          <RotateCcw size={16} />
          <span>Try Again</span>
        </button>
      )}
    </div>
  );
}
