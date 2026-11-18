import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SearchBar from '../components/SearchBar';
import JobCard from '../components/JobCard';
import FilterSidebar from '../components/FilterSidebar';
import SortDropdown from '../components/SortDropdown';
import LoadingSkeleton from '../components/LoadingSkeleton';
import EmptyState from '../components/EmptyState';
import ErrorState from '../components/ErrorState';
import { jobService } from '../services/jobService';
import { savedJobsService } from '../services/savedJobsService';
import { useAuth } from '../context/AuthContext';
import { SlidersHorizontal, X } from 'lucide-react';

export default function Jobs() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { isAuthenticated } = useAuth();

  // Read search parameters from URL
  const queryKeyword = searchParams.get('keyword') || searchParams.get('role') || '';
  const queryLocation = searchParams.get('location') || '';
  const queryWorkMode = searchParams.get('workMode') || '';
  const queryJobType = searchParams.get('jobType') || '';
  const queryExperience = searchParams.get('experience') || '';
  const querySalary = searchParams.get('salary') || '';
  const queryDatePosted = searchParams.get('datePosted') || '';
  const querySort = searchParams.get('sort') || 'relevance';

  const [filters, setFilters] = useState({
    location: queryLocation,
    workMode: queryWorkMode,
    jobType: queryJobType,
    experience: queryExperience,
    salary: querySalary,
    datePosted: queryDatePosted,
    sort: querySort,
  });

  const [jobs, setJobs] = useState([]);
  const [savedJobIds, setSavedJobIds] = useState(new Set());
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Sync state when URL params change
  useEffect(() => {
    setFilters({
      location: searchParams.get('location') || '',
      workMode: searchParams.get('workMode') || '',
      jobType: searchParams.get('jobType') || '',
      experience: searchParams.get('experience') || '',
      salary: searchParams.get('salary') || '',
      datePosted: searchParams.get('datePosted') || '',
      sort: searchParams.get('sort') || 'relevance',
    });
  }, [searchParams]);

  // Load saved job IDs for bookmark icons
  const loadSavedJobIds = useCallback(async () => {
    if (!isAuthenticated) return;
    try {
      const res = await savedJobsService.getSavedJobs();
      if (res.success && Array.isArray(res.data)) {
        const idSet = new Set(res.data.map((item) => item.jobId));
        setSavedJobIds(idSet);
      }
    } catch {
      // Ignore unauthenticated
    }
  }, [isAuthenticated]);

  // Fetch jobs from backend
  const fetchJobs = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const params = {
        keyword: queryKeyword,
        location: filters.location || queryLocation,
        workMode: filters.workMode,
        jobType: filters.jobType,
        experience: filters.experience,
        salary: filters.salary,
        datePosted: filters.datePosted,
        sort: filters.sort,
      };

      const response = await jobService.searchJobs(params);

      if (response.success) {
        setJobs(response.jobs || []);
        setTotalCount(typeof response.total === 'number' ? response.total : (response.jobs || []).length);
      } else {
        setJobs([]);
        setTotalCount(0);
      }
    } catch (err) {
      console.warn('Job retrieval error:', err);
      setError('Unable to load jobs right now.');
      setJobs([]);
      setTotalCount(0);
    } finally {
      setLoading(false);
    }
  }, [queryKeyword, queryLocation, filters]);

  useEffect(() => {
    fetchJobs();
    loadSavedJobIds();
  }, [fetchJobs, loadSavedJobIds]);

  // Handle new search from top search bar
  const handleSearchSubmit = ({ role, location }) => {
    const newParams = new URLSearchParams();
    if (role) newParams.append('keyword', role);
    if (location) newParams.append('location', location);
    setSearchParams(newParams);
  };

  // Immediate filter change handler
  const handleFilterChange = (key, value) => {
    const updated = { ...filters, [key]: value };
    setFilters(updated);

    const newParams = new URLSearchParams();
    if (queryKeyword) newParams.append('keyword', queryKeyword);
    if (updated.location) newParams.append('location', updated.location);
    if (updated.workMode) newParams.append('workMode', updated.workMode);
    if (updated.jobType) newParams.append('jobType', updated.jobType);
    if (updated.experience) newParams.append('experience', updated.experience);
    if (updated.salary) newParams.append('salary', updated.salary);
    if (updated.datePosted) newParams.append('datePosted', updated.datePosted);
    if (updated.sort && updated.sort !== 'relevance') newParams.append('sort', updated.sort);

    setSearchParams(newParams);
  };

  const handleSortChange = (newSort) => {
    handleFilterChange('sort', newSort);
  };

  const handleApplyFilters = () => {
    setMobileFilterOpen(false);
  };

  const handleClearFilters = () => {
    setFilters({
      location: '',
      workMode: '',
      jobType: '',
      experience: '',
      salary: '',
      datePosted: '',
      sort: 'relevance',
    });

    const newParams = new URLSearchParams();
    if (queryKeyword) newParams.append('keyword', queryKeyword);
    setSearchParams(newParams);
    setMobileFilterOpen(false);
  };

  // Build page title & description
  const activeRole = queryKeyword || 'All Roles';
  const activeLocation = filters.location || queryLocation || 'All Locations';
  const loadingMessage = queryKeyword && activeLocation !== 'All Locations'
    ? `Searching for ${queryKeyword} jobs in ${activeLocation}...`
    : `Searching for real jobs on Adzuna...`;

  return (
    <div className="app-wrapper">
      <Navbar />

      <main className="main-content">
        <div className="container" style={{ paddingTop: '2rem', paddingBottom: '3rem' }}>
          {/* Top Search Bar */}
          <SearchBar
            initialRole={queryKeyword}
            initialLocation={queryLocation}
            onSearch={handleSearchSubmit}
            showQuickTags={false}
          />

          {/* Results Summary Bar */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '1.5rem',
              flexWrap: 'wrap',
              gap: '1rem',
              paddingBottom: '1rem',
              borderBottom: '1px solid var(--slate-200)'
            }}
          >
            <div>
              <h1
                style={{
                  fontSize: '1.5rem',
                  fontWeight: 800,
                  color: 'var(--slate-900)',
                  marginBottom: '0.2rem',
                  textTransform: 'capitalize'
                }}
              >
                {activeRole} in {activeLocation}
              </h1>
              <p style={{ fontSize: '0.925rem', color: 'var(--slate-500)', fontWeight: 600 }}>
                {loading ? 'Searching Adzuna...' : `${totalCount} ${totalCount === 1 ? 'job' : 'jobs'} found`}
              </p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              {/* Sort Dropdown */}
              <SortDropdown value={filters.sort} onChange={handleSortChange} />

              {/* Mobile Filter Toggle Button */}
              <button
                type="button"
                onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
                className="btn btn-secondary btn-sm mobile-filter-toggle-btn"
                style={{ display: 'none' }}
              >
                <SlidersHorizontal size={16} />
                <span>Filters</span>
              </button>
            </div>
          </div>

          {/* Main 2-Column Search Results Layout */}
          <div className="jobs-layout-grid">
            {/* Left Filter Sidebar (Desktop) */}
            <aside className="filter-sidebar-desktop">
              <FilterSidebar
                filters={filters}
                onChange={handleFilterChange}
                onApply={handleApplyFilters}
                onClear={handleClearFilters}
              />
            </aside>

            {/* Mobile Filter Drawer */}
            {mobileFilterOpen && (
              <div
                style={{
                  position: 'fixed',
                  inset: 0,
                  backgroundColor: 'rgba(0, 0, 0, 0.5)',
                  zIndex: 200,
                  display: 'flex',
                  justifyContent: 'flex-end',
                }}
              >
                <div
                  style={{
                    backgroundColor: 'white',
                    width: '320px',
                    maxWidth: '85%',
                    height: '100%',
                    overflowY: 'auto',
                    padding: '1.5rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1rem',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: 800 }}>Filters</h3>
                    <button
                      type="button"
                      onClick={() => setMobileFilterOpen(false)}
                      className="btn btn-secondary btn-sm"
                      style={{ padding: '0.4rem' }}
                    >
                      <X size={18} />
                    </button>
                  </div>
                  <FilterSidebar
                    filters={filters}
                    onChange={handleFilterChange}
                    onApply={handleApplyFilters}
                    onClear={handleClearFilters}
                  />
                </div>
              </div>
            )}

            {/* Right Job Cards Column */}
            <section style={{ minWidth: 0, flex: 1 }}>
              {/* Error State */}
              {error && <ErrorState onRetry={fetchJobs} />}

              {/* Loading State */}
              {loading && !error && (
                <LoadingSkeleton count={4} message={loadingMessage} />
              )}

              {/* Empty State */}
              {!loading && !error && jobs.length === 0 && (
                <EmptyState
                  keyword={queryKeyword}
                  location={filters.location || queryLocation}
                  onClearFilters={handleClearFilters}
                />
              )}

              {/* Jobs List */}
              {!loading && !error && jobs.length > 0 && (
                <div className="jobs-cards-grid">
                  {jobs.map((job) => (
                    <JobCard
                      key={job.id}
                      job={job}
                      isSavedInitial={savedJobIds.has(job.id)}
                    />
                  ))}
                </div>
              )}
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
