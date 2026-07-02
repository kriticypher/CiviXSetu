import React, { useState } from 'react';
import { 
  Trash2, 
  Lightbulb, 
  Droplets, 
  AlertTriangle, 
  HelpCircle, 
  MapPin, 
  Calendar,
  CheckCircle,
  Clock,
  Search,
  Filter,
  RefreshCw,
  Hammer
} from 'lucide-react';

// Icon mapper for categories
export const CategoryIcon = ({ category, size = 16, className = "" }) => {
  switch (category) {
    case 'Garbage':
      return <Trash2 size={size} className={className} />;
    case 'Potholes':
      return <Hammer size={size} className={className} />;
    case 'Streetlights':
      return <Lightbulb size={size} className={className} />;
    case 'Water Leakage':
      return <Droplets size={size} className={className} />;
    default:
      return <HelpCircle size={size} className={className} />;
  }
};

export default function IssueFeed({ issues, locations, onUpdateStatus }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');

  const categories = ["Garbage", "Potholes", "Streetlights", "Water Leakage", "Other"];

  // Filtering logic
  const filteredIssues = issues.filter(issue => {
    const matchesSearch = 
      issue.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      issue.description.toLowerCase().includes(searchTerm.toLowerCase());
      
    const matchesCategory = selectedCategory === 'All' || issue.category === selectedCategory;
    const matchesLocation = selectedLocation === 'All' || issue.location === selectedLocation;
    const matchesStatus = selectedStatus === 'All' || issue.status === selectedStatus;

    return matchesSearch && matchesCategory && matchesLocation && matchesStatus;
  });

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('All');
    setSelectedLocation('All');
    setSelectedStatus('All');
  };

  return (
    <div className="feed-container">
      {/* Header and Search Filters */}
      <div className="feed-header">
        <div>
          <h2 style={{ fontFamily: 'var(--font-title)', fontSize: '1.5rem', fontWeight: '800' }}>
            Civic Community Feed
          </h2>
          <p className="stat-label">
            Browse, track, and update civic issue reports submitted by neighbors in real-time.
          </p>
        </div>
      </div>

      {/* Filter and Search Panel */}
      <div className="search-filter-bar" style={{ marginBottom: '2rem' }}>
        {/* Search */}
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
          <Search size={16} style={{ position: 'absolute', left: '10px', color: 'var(--text-muted)' }} />
          <input
            type="text"
            className="form-input"
            style={{ paddingLeft: '2.25rem', height: '100%' }}
            placeholder="Search keyword..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Category Filter */}
        <select
          className="form-select"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="All">Filter Category (All)</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>

        {/* Location Filter */}
        <select
          className="form-select"
          value={selectedLocation}
          onChange={(e) => setSelectedLocation(e.target.value)}
        >
          <option value="All">Filter Location (All)</option>
          {locations.map(loc => (
            <option key={loc} value={loc}>{loc}</option>
          ))}
        </select>

        {/* Status Filter */}
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <select
            className="form-select"
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            style={{ flexGrow: 1 }}
          >
            <option value="All">Filter Status (All)</option>
            <option value="Pending">Pending</option>
            <option value="Resolved">Resolved</option>
          </select>

          {(searchTerm || selectedCategory !== 'All' || selectedLocation !== 'All' || selectedStatus !== 'All') && (
            <button 
              onClick={clearFilters}
              className="status-toggle-btn"
              style={{ border: '1px solid var(--danger-border)', color: 'var(--danger)', padding: '0.5rem' }}
              title="Clear Filters"
            >
              <RefreshCw size={14} />
            </button>
          )}
        </div>
      </div>

      {/* Issues Grid Feed */}
      <div className="issue-list">
        {filteredIssues.length > 0 ? (
          filteredIssues.map((issue) => (
            <div key={issue.id} className="card issue-card">
              <div>
                {/* Header */}
                <div className="issue-card-header">
                  <span className="issue-card-title">{issue.title}</span>
                  <span className={`issue-badge ${issue.status === 'Resolved' ? 'status-resolved' : 'status-pending'}`}>
                    {issue.status === 'Resolved' ? <CheckCircle size={12} /> : <Clock size={12} />}
                    {issue.status}
                  </span>
                </div>

                {/* Badges / Metadata */}
                <div className="issue-meta-row">
                  <span className="issue-badge category">
                    <CategoryIcon category={issue.category} size={12} />
                    {issue.category}
                  </span>
                  
                  <span className="issue-badge location">
                    <MapPin size={12} />
                    {issue.location}
                  </span>

                  <span className={`issue-badge ${issue.priority === 'Urgent' ? 'urgent' : 'standard'}`}>
                    {issue.priority === 'Urgent' && <AlertTriangle size={12} />}
                    {issue.priority} Priority
                  </span>
                </div>

                {/* Description */}
                <p className="issue-description">{issue.description}</p>
              </div>

              {/* Action bar */}
              <div className="issue-card-actions">
                <span className="issue-date" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Calendar size={12} />
                  Reported on {issue.date}
                </span>

                <button
                  onClick={() => onUpdateStatus(issue.id, issue.status === 'Pending' ? 'Resolved' : 'Pending')}
                  className={`status-toggle-btn ${issue.status === 'Pending' ? 'mark-resolved' : 'mark-pending'}`}
                >
                  {issue.status === 'Pending' ? (
                    <>
                      <CheckCircle size={14} />
                      <span>Mark Resolved</span>
                    </>
                  ) : (
                    <>
                      <Clock size={14} />
                      <span>Re-open Issue</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="empty-feed">
            <AlertTriangle size={48} style={{ color: 'var(--text-muted)' }} />
            <h3 className="empty-feed-title">No reports match your filters</h3>
            <p className="stat-label">Try broadening your search keyword or clearing selected filtering criteria.</p>
            <button onClick={clearFilters} className="btn-submit" style={{ padding: '0.5rem 1rem' }}>
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
