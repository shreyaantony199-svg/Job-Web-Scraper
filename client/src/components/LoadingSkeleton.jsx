import React from 'react';
import { Loader2 } from 'lucide-react';

export default function LoadingSkeleton({ count = 4, message = 'Searching multiple job sources…' }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* Loading banner message */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          padding: '1rem 1.25rem',
          backgroundColor: 'var(--primary-50)',
          border: '1px solid var(--primary-200)',
          borderRadius: '0.75rem',
          color: 'var(--primary-700)',
          fontWeight: 600,
          fontSize: '0.925rem',
        }}
      >
        <Loader2 size={20} className="animate-spin" style={{ animation: 'spin 1s linear infinite' }} />
        <span>{message}</span>
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>

      {/* Skeleton cards */}
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="job-card animate-shimmer"
          style={{ height: '210px', opacity: 0.85 }}
        >
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <div
              style={{
                width: '3.25rem',
                height: '3.25rem',
                borderRadius: '0.625rem',
                backgroundColor: 'var(--slate-200)',
              }}
            />
            <div style={{ flex: 1 }}>
              <div
                style={{
                  height: '1.25rem',
                  width: '45%',
                  backgroundColor: 'var(--slate-200)',
                  borderRadius: '0.25rem',
                  marginBottom: '0.5rem',
                }}
              />
              <div
                style={{
                  height: '0.9rem',
                  width: '25%',
                  backgroundColor: 'var(--slate-200)',
                  borderRadius: '0.25rem',
                }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem', margin: '1rem 0' }}>
            <div style={{ height: '1.5rem', width: '80px', backgroundColor: 'var(--slate-200)', borderRadius: '0.375rem' }} />
            <div style={{ height: '1.5rem', width: '100px', backgroundColor: 'var(--slate-200)', borderRadius: '0.375rem' }} />
            <div style={{ height: '1.5rem', width: '90px', backgroundColor: 'var(--slate-200)', borderRadius: '0.375rem' }} />
          </div>

          <div
            style={{
              height: '2.5rem',
              width: '100%',
              backgroundColor: 'var(--slate-200)',
              borderRadius: '0.375rem',
              marginTop: 'auto',
            }}
          />
        </div>
      ))}
    </div>
  );
}

