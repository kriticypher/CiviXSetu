import React, { useState } from 'react';
import { PlusCircle, Check, AlertTriangle, ArrowRight } from 'lucide-react';

export default function ReportForm({ locations, onAddIssue, onAddLocation, setActiveTab }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Garbage');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState(locations[0] || '');
  const [priority, setPriority] = useState('Standard');
  
  // Custom location fields
  const [showCustomLocation, setShowCustomLocation] = useState(false);
  const [customLocationName, setCustomLocationName] = useState('');
  
  // Success states
  const [successMessage, setSuccessMessage] = useState(false);

  const categories = [
    "Garbage",
    "Potholes",
    "Streetlights",
    "Water Leakage",
    "Other"
  ];

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !description.trim()) {
      alert('Please fill out all required fields.');
      return;
    }

    let finalLocation = location;

    // Handle custom location adding
    if (showCustomLocation) {
      const trimmedCustom = customLocationName.trim();
      if (!trimmedCustom) {
        alert('Please specify the custom neighborhood name.');
        return;
      }
      
      // Add the new location if it doesn't already exist
      if (!locations.includes(trimmedCustom)) {
        onAddLocation(trimmedCustom);
      }
      finalLocation = trimmedCustom;
    }

    const newIssue = {
      id: Date.now(),
      title: title.trim(),
      category,
      description: description.trim(),
      location: finalLocation,
      priority,
      status: 'Pending',
      date: new Date().toISOString().split('T')[0]
    };

    onAddIssue(newIssue);
    setSuccessMessage(true);

    // Reset Form
    setTitle('');
    setDescription('');
    setPriority('Standard');
    setCustomLocationName('');
    setShowCustomLocation(false);
    
    // Select first location or the newly added one
    setLocation(finalLocation);

    // Hide success message after 5 seconds
    setTimeout(() => {
      setSuccessMessage(false);
    }, 5000);
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      <div className="card">
        <h2 className="card-title">
          <PlusCircle size={22} style={{ color: 'var(--primary)' }} />
          Report a New Civic Issue
        </h2>
        <p className="stat-label" style={{ marginBottom: '1.5rem' }}>
          Fill in the details below to alert municipality crews and fellow citizens.
        </p>

        {successMessage && (
          <div className="alert-success">
            <Check size={18} />
            <div style={{ flexGrow: 1 }}>
              <strong>Success!</strong> Issue has been logged and published.
            </div>
            <button 
              onClick={() => setActiveTab('feed')} 
              className="status-toggle-btn mark-resolved"
              style={{ padding: '0.2rem 0.5rem', fontSize: '0.75rem', border: 'none', background: 'white' }}
            >
              <span>View Feed</span>
              <ArrowRight size={12} />
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="form-grid">
          
          <div className="form-group">
            <label className="form-label">Issue Title *</label>
            <input
              type="text"
              className="form-input"
              placeholder="e.g., Overflowing trash bin near school gate"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Category *</label>
            <select
              className="form-select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Neighborhood / Location *</label>
            {!showCustomLocation ? (
              <>
                <select
                  className="form-select"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                >
                  {locations.map((loc) => (
                    <option key={loc} value={loc}>{loc}</option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => setShowCustomLocation(true)}
                  className="status-toggle-btn"
                  style={{ alignSelf: 'flex-start', marginTop: '0.25rem', fontSize: '0.75rem' }}
                >
                  + Add New Neighborhood
                </button>
              </>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <div className="inline-add-group">
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Enter neighborhood name"
                    value={customLocationName}
                    onChange={(e) => setCustomLocationName(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowCustomLocation(false)}
                    className="inline-add-btn"
                    style={{ backgroundColor: '#64748b' }}
                  >
                    Cancel
                  </button>
                </div>
                <span className="stat-label">This will add the location to our central registry.</span>
              </div>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">Detailed Description *</label>
            <textarea
              className="form-textarea"
              placeholder="Provide specific details such as landmarks, specific street numbers, and how long the issue has persisted..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Priority / Severity Level</label>
            <div className="priority-options">
              <button
                type="button"
                className={`priority-btn standard ${priority === 'Standard' ? 'active' : ''}`}
                onClick={() => setPriority('Standard')}
              >
                Standard
              </button>
              <button
                type="button"
                className={`priority-btn urgent ${priority === 'Urgent' ? 'active' : ''}`}
                onClick={() => setPriority('Urgent')}
              >
                <AlertTriangle size={14} />
                Urgent Action
              </button>
            </div>
          </div>

          <button type="submit" className="btn-submit">
            <PlusCircle size={18} />
            <span>Submit Issue Report</span>
          </button>

        </form>
      </div>
    </div>
  );
}
