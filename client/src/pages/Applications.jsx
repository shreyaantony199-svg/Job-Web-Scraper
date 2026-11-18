import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { applicationService } from '../services/applicationService';
import { useToast } from '../context/ToastContext';
import {
  FileCheck2,
  Plus,
  Trash2,
  Edit3,
  Calendar,
  Building2,
  Briefcase,
  Search,
  CheckCircle2,
  XCircle,
  Clock,
  HelpCircle,
  X
} from 'lucide-react';

const STATUS_LIST = ['All', 'Applied', 'Under Review', 'Interview', 'Selected', 'Rejected'];

export default function Applications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newAppForm, setNewAppForm] = useState({
    jobTitle: '',
    company: '',
    source: 'Adzuna',
    status: 'Applied',
    notes: '',
  });

  const { addToast } = useToast();

  const loadApplications = async () => {
    setLoading(true);
    try {
      const res = await applicationService.getApplications();
      if (res.success && Array.isArray(res.data)) {
        setApplications(res.data);
      }
    } catch (err) {
      addToast('Could not load application records.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadApplications();
  }, []);

  const handleStatusChange = async (appId, newStatus) => {
    try {
      await applicationService.updateApplication(appId, { status: newStatus });
      setApplications((prev) =>
        prev.map((app) => (app.id === appId ? { ...app, status: newStatus } : app))
      );
      addToast(`Status updated to ${newStatus}`, 'success');
    } catch (err) {
      addToast('Failed to update status.', 'error');
    }
  };

  const handleDelete = async (appId) => {
    try {
      await applicationService.deleteApplication(appId);
      setApplications((prev) => prev.filter((app) => app.id !== appId));
      addToast('Application record removed.', 'info');
    } catch (err) {
      addToast('Could not delete application.', 'error');
    }
  };

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    if (!newAppForm.jobTitle.trim() || !newAppForm.company.trim()) {
      addToast('Job title and company name are required.', 'error');
      return;
    }

    try {
      const res = await applicationService.createApplication(newAppForm);
      if (res.success && res.data) {
        setApplications((prev) => [res.data, ...prev]);
        addToast('Application tracked successfully!', 'success');
        setIsAddModalOpen(false);
        setNewAppForm({
          jobTitle: '',
          company: '',
          source: 'Adzuna',
          status: 'Applied',
          notes: '',
        });
      }
    } catch (err) {
      addToast('Could not create application record.', 'error');
    }
  };

  const getStatusBadgeStyle = (status) => {
    switch (status) {
      case 'Applied':
        return { bg: '#eff6ff', color: '#1d4ed8', border: '#bfdbfe' };
      case 'Under Review':
        return { bg: '#fffbeb', color: '#b45309', border: '#fde68a' };
      case 'Interview':
        return { bg: '#faf5ff', color: '#7e22ce', border: '#e9d5ff' };
      case 'Selected':
        return { bg: '#ecfdf5', color: '#047857', border: '#a7f3d0' };
      case 'Rejected':
        return { bg: '#fff1f2', color: '#be123c', border: '#fecdd3' };
      default:
        return { bg: '#f1f5f9', color: '#475569', border: '#cbd5e1' };
    }
  };

  const filteredApps = selectedStatus === 'All'
    ? applications
    : applications.filter((a) => a.status === selectedStatus);

  return (
    <div className="app-wrapper">
      <Navbar />

      <main className="main-content">
        <div className="container" style={{ paddingTop: '2.5rem' }}>
          {/* Top Title & Add Button */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '2rem',
              flexWrap: 'wrap',
              gap: '1rem',
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.35rem' }}>
                <FileCheck2 size={24} color="var(--primary-600)" />
                <h1 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--slate-900)' }}>
                  Application Tracker
                </h1>
              </div>
              <p style={{ color: 'var(--slate-600)', fontSize: '1rem' }}>
                Monitor your interview pipeline and application statuses across companies
              </p>
            </div>

            <button
              onClick={() => setIsAddModalOpen(true)}
              className="btn btn-primary"
            >
              <Plus size={18} />
              <span>Track New Application</span>
            </button>
          </div>

          {/* Status Filter Tabs */}
          <div
            style={{
              display: 'flex',
              gap: '0.5rem',
              overflowX: 'auto',
              paddingBottom: '0.5rem',
              marginBottom: '2rem',
            }}
          >
            {STATUS_LIST.map((st) => {
              const count = st === 'All'
                ? applications.length
                : applications.filter((a) => a.status === st).length;

              const active = selectedStatus === st;

              return (
                <button
                  key={st}
                  onClick={() => setSelectedStatus(st)}
                  className={`btn btn-sm ${active ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ borderRadius: '2rem' }}
                >
                  <span>{st}</span>
                  <span
                    style={{
                      padding: '0.1rem 0.45rem',
                      borderRadius: '1rem',
                      backgroundColor: active ? 'rgba(255,255,255,0.25)' : 'var(--slate-200)',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                    }}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Table / Cards View */}
          {loading ? (
            <div style={{ textAlign: 'center', padding: '4rem 0' }}>
              <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" style={{ margin: '0 auto 1rem' }} />
              <p style={{ color: 'var(--slate-600)' }}>Loading application records...</p>
            </div>
          ) : filteredApps.length === 0 ? (
            <div
              style={{
                backgroundColor: 'white',
                borderRadius: '1rem',
                border: '1px solid var(--slate-200)',
                padding: '4rem 2rem',
                textAlign: 'center',
                maxWidth: '560px',
                margin: '0 auto',
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              <FileCheck2 size={40} color="var(--slate-400)" style={{ margin: '0 auto 1rem' }} />
              <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--slate-900)', marginBottom: '0.5rem' }}>
                No applications in this category.
              </h3>
              <p style={{ color: 'var(--slate-600)', marginBottom: '1.5rem', fontSize: '0.95rem' }}>
                Track applications when viewing jobs or manually log off-platform opportunities.
              </p>
              <button
                onClick={() => setIsAddModalOpen(true)}
                className="btn btn-primary"
              >
                <Plus size={16} />
                <span>Add First Entry</span>
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {filteredApps.map((app) => {
                const badge = getStatusBadgeStyle(app.status);

                return (
                  <div
                    key={app.id}
                    style={{
                      backgroundColor: 'white',
                      borderRadius: '0.875rem',
                      border: '1px solid var(--slate-200)',
                      padding: '1.5rem',
                      boxShadow: 'var(--shadow-sm)',
                      display: 'flex',
                      flexWrap: 'wrap',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '1.25rem',
                    }}
                  >
                    <div style={{ flex: 1, minWidth: '260px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.35rem' }}>
                        <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--slate-900)' }}>
                          {app.jobTitle}
                        </h3>
                        <span
                          style={{
                            padding: '0.2rem 0.65rem',
                            borderRadius: '2rem',
                            fontSize: '0.785rem',
                            fontWeight: 700,
                            backgroundColor: badge.bg,
                            color: badge.color,
                            border: `1px solid ${badge.border}`,
                          }}
                        >
                          {app.status}
                        </span>
                      </div>

                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', color: 'var(--slate-600)', fontSize: '0.875rem', marginBottom: '0.65rem' }}>
                        <span style={{ fontWeight: 600, color: 'var(--slate-800)' }}>{app.company}</span>
                        <span>•</span>
                        <span>Applied on: {app.appliedDate || 'Recent'}</span>
                        <span>•</span>
                        <span>Source: {app.source || 'Direct'}</span>
                      </div>

                      {app.notes && (
                        <p style={{ fontSize: '0.865rem', color: 'var(--slate-600)', backgroundColor: 'var(--slate-50)', padding: '0.5rem 0.75rem', borderRadius: '0.375rem', border: '1px solid var(--slate-200)' }}>
                          <strong>Notes:</strong> {app.notes}
                        </p>
                      )}
                    </div>

                    {/* Right: Status Dropdown & Delete */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div>
                        <select
                          value={app.status}
                          onChange={(e) => handleStatusChange(app.id, e.target.value)}
                          className="search-field-input"
                          style={{ padding: '0.5rem 0.75rem', fontSize: '0.85rem', cursor: 'pointer' }}
                        >
                          <option value="Applied">Applied</option>
                          <option value="Under Review">Under Review</option>
                          <option value="Interview">Interview</option>
                          <option value="Selected">Selected</option>
                          <option value="Rejected">Rejected</option>
                        </select>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleDelete(app.id)}
                        className="btn btn-secondary btn-sm"
                        style={{ color: 'var(--rose-600)' }}
                        title="Delete application record"
                      >
                        <Trash2 size={16} />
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

      {/* Manual Track Application Modal */}
      {isAddModalOpen && (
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
              maxWidth: '500px',
              width: '100%',
              boxShadow: 'var(--shadow-xl)',
              overflow: 'hidden',
              animation: 'fadeIn 0.2s ease-out',
            }}
          >
            <div
              style={{
                padding: '1.25rem 1.5rem',
                borderBottom: '1px solid var(--slate-200)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--slate-900)' }}>
                Track New Application
              </h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--slate-400)' }}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleAddSubmit} style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--slate-700)', marginBottom: '0.35rem' }}>
                  Job Role / Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. AI Engineer"
                  value={newAppForm.jobTitle}
                  onChange={(e) => setNewAppForm({ ...newAppForm, jobTitle: e.target.value })}
                  className="search-field-input"
                  style={{ paddingLeft: '1rem' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--slate-700)', marginBottom: '0.35rem' }}>
                  Company Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Tata Consultancy Services"
                  value={newAppForm.company}
                  onChange={(e) => setNewAppForm({ ...newAppForm, company: e.target.value })}
                  className="search-field-input"
                  style={{ paddingLeft: '1rem' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--slate-700)', marginBottom: '0.35rem' }}>
                  Source Portal
                </label>
                <input
                  type="text"
                  placeholder="Adzuna or company site"
                  value={newAppForm.source}
                  onChange={(e) => setNewAppForm({ ...newAppForm, source: e.target.value })}
                  className="search-field-input"
                  style={{ paddingLeft: '1rem' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--slate-700)', marginBottom: '0.35rem' }}>
                  Current Status
                </label>
                <select
                  value={newAppForm.status}
                  onChange={(e) => setNewAppForm({ ...newAppForm, status: e.target.value })}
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

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--slate-700)', marginBottom: '0.35rem' }}>
                  Notes
                </label>
                <textarea
                  rows={2}
                  placeholder="Interview round details, recruiter contact, etc."
                  value={newAppForm.notes}
                  onChange={(e) => setNewAppForm({ ...newAppForm, notes: e.target.value })}
                  className="search-field-input"
                  style={{ paddingLeft: '1rem', resize: 'vertical' }}
                />
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="btn btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Save Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

