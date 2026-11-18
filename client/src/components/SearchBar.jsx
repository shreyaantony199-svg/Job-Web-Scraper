import React, { useState, useEffect } from 'react';
import { Search, MapPin, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function SearchBar({
  initialRole = '',
  initialLocation = '',
  onSearch = null,
  showQuickTags = true,
}) {
  const [role, setRole] = useState(initialRole);
  const [location, setLocation] = useState(initialLocation);
  const navigate = useNavigate();

  useEffect(() => {
    setRole(initialRole);
    setLocation(initialLocation);
  }, [initialRole, initialLocation]);

  const executeSearch = () => {
    const trimmedRole = role.trim();
    const trimmedLocation = location.trim();

    if (onSearch) {
      onSearch({ role: trimmedRole, location: trimmedLocation });
    } else {
      const params = new URLSearchParams();
      if (trimmedRole) params.append('keyword', trimmedRole);
      if (trimmedLocation) params.append('location', trimmedLocation);
      navigate(`/jobs?${params.toString()}`);
    }
  };

  const handleSubmit = (e) => {
    if (e) e.preventDefault();
    executeSearch();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      executeSearch();
    }
  };

  const handleQuickTagClick = (tagRole, tagLocation) => {
    setRole(tagRole);
    setLocation(tagLocation);
    if (onSearch) {
      onSearch({ role: tagRole, location: tagLocation });
    } else {
      navigate(`/jobs?keyword=${encodeURIComponent(tagRole)}&location=${encodeURIComponent(tagLocation)}`);
    }
  };

  return (
    <div className="search-hero-box">
      <form onSubmit={handleSubmit}>
        <div className="search-inputs-grid">
          {/* Job Role Input: Accepts ANY role, handles onChange and onKeyDown */}
          <div className="search-field" style={{ flex: 1.5 }}>
            <Search className="search-field-icon" size={20} />
            <input
              type="text"
              id="jobRoleInput"
              className="search-field-input"
              placeholder="Enter job title, skills, or keywords (e.g. AI Engineer, Python Developer)"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              onKeyDown={handleKeyDown}
              aria-label="Job title, skills, or keywords"
            />
          </div>

          {/* Location Selection: Only supported 5 cities */}
          <div className="search-field" style={{ flex: 1 }}>
            <MapPin className="search-field-icon" size={20} />
            <select
              id="jobLocationSelect"
              className="search-field-input"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              aria-label="Select Location"
              style={{ cursor: 'pointer' }}
            >
              <option value="">All Supported Cities</option>
              <option value="Mumbai">Mumbai</option>
              <option value="Bangalore">Bangalore</option>
              <option value="Chennai">Chennai</option>
              <option value="Hyderabad">Hyderabad</option>
              <option value="Delhi">Delhi</option>
            </select>
          </div>

          {/* Search Button */}
          <button type="submit" className="btn btn-primary btn-lg" id="searchJobsBtn">
            <span>Search Jobs</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </form>

      {/* Popular Searches as Clickable Chips */}
      {showQuickTags && (
        <div className="quick-search-tags">
          <span className="quick-tag-label">Popular Searches:</span>
          <button
            type="button"
            className="quick-tag-pill"
            onClick={() => handleQuickTagClick('AI Engineer', 'Mumbai')}
          >
            AI Engineer — Mumbai
          </button>
          <button
            type="button"
            className="quick-tag-pill"
            onClick={() => handleQuickTagClick('Data Analyst', 'Chennai')}
          >
            Data Analyst — Chennai
          </button>
          <button
            type="button"
            className="quick-tag-pill"
            onClick={() => handleQuickTagClick('Data Engineer', 'Bangalore')}
          >
            Data Engineer — Bangalore
          </button>
          <button
            type="button"
            className="quick-tag-pill"
            onClick={() => handleQuickTagClick('Software Developer', 'Hyderabad')}
          >
            Software Developer — Hyderabad
          </button>
          <button
            type="button"
            className="quick-tag-pill"
            onClick={() => handleQuickTagClick('Cybersecurity Analyst', 'Delhi')}
          >
            Cybersecurity Analyst — Delhi
          </button>
          <button
            type="button"
            className="quick-tag-pill"
            onClick={() => handleQuickTagClick('UiPath Developer', 'Mumbai')}
          >
            UiPath Developer — Mumbai
          </button>
        </div>
      )}
    </div>
  );
}
