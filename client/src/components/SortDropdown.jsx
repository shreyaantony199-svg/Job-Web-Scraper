import React from 'react';
import { ArrowUpDown } from 'lucide-react';

export default function SortDropdown({ value = 'relevance', onChange }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
      <label htmlFor="sortSelect" style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--slate-600)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
        <ArrowUpDown size={14} />
        <span>Sort by:</span>
      </label>
      <select
        id="sortSelect"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="form-control"
        style={{
          padding: '0.45rem 2rem 0.45rem 0.85rem',
          fontSize: '0.875rem',
          fontWeight: 600,
          color: 'var(--slate-800)',
          borderRadius: '0.5rem',
          border: '1px solid var(--slate-300)',
          backgroundColor: 'white',
          cursor: 'pointer'
        }}
      >
        <option value="relevance">Relevance</option>
        <option value="newest">Newest</option>
        <option value="salary_desc">Salary: High to Low</option>
        <option value="salary_asc">Salary: Low to High</option>
      </select>
    </div>
  );
}
