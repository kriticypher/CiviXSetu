import React, { useState } from 'react';
import { Star, MapPin, Send, MessageSquare, Calendar, User, PlusCircle } from 'lucide-react';

export default function CleanlinessRatings({ locations, ratings, onAddRating, onAddLocation }) {
  const [selectedLocation, setSelectedLocation] = useState(locations[0] || '');
  const [ratingValue, setRatingValue] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  
  // Custom location fields
  const [showCustomLocation, setShowCustomLocation] = useState(false);
  const [customLocationName, setCustomLocationName] = useState('');
  
  // Success banner
  const [successBanner, setSuccessBanner] = useState(false);

  // Calculate stats for each neighborhood
  const neighborhoodStats = locations.map(loc => {
    const locRatings = ratings.filter(r => r.location === loc);
    const totalRatings = locRatings.length;
    const avgScore = totalRatings > 0
      ? (locRatings.reduce((sum, r) => sum + r.rating, 0) / totalRatings).toFixed(1)
      : null;

    return {
      name: loc,
      avgScore: avgScore !== null ? parseFloat(avgScore) : null,
      totalRatings
    };
  });

  const getCleanlinessClass = (score) => {
    if (score === null) return 'medium'; // Default
    if (score >= 4.0) return 'good';
    if (score >= 2.5) return 'medium';
    return 'poor';
  };

  const getCleanlinessLabel = (score) => {
    if (score === null) return 'No Ratings Yet';
    if (score >= 4.0) return 'Excellent / Pristine';
    if (score >= 2.5) return 'Satisfactory / Moderate';
    return 'Poor / Needs Sweep';
  };

  const handleSubmitRating = (e) => {
    e.preventDefault();

    let finalLocation = selectedLocation;

    if (showCustomLocation) {
      const trimmedCustom = customLocationName.trim();
      if (!trimmedCustom) {
        alert('Please specify the custom neighborhood name.');
        return;
      }

      if (!locations.includes(trimmedCustom)) {
        onAddLocation(trimmedCustom);
      }
      finalLocation = trimmedCustom;
    }

    const newRatingObj = {
      id: Date.now(),
      location: finalLocation,
      rating: ratingValue,
      comment: comment.trim() || 'Cleanliness evaluation submitted.',
      date: new Date().toISOString().split('T')[0]
    };

    onAddRating(newRatingObj);
    setSuccessBanner(true);

    // Reset fields
    setComment('');
    setRatingValue(5);
    setCustomLocationName('');
    setShowCustomLocation(false);
    setSelectedLocation(finalLocation);

    setTimeout(() => {
      setSuccessBanner(false);
    }, 4000);
  };

  // Render gold stars
  const StarDisplay = ({ score }) => {
    const fullStars = Math.round(score || 0);
    return (
      <div className="star-display">
        {[...Array(5)].map((_, i) => (
          <Star 
            key={i} 
            size={16} 
            style={{ 
              fill: i < fullStars ? '#fbbf24' : 'none', 
              color: i < fullStars ? '#fbbf24' : '#d1d5db' 
            }} 
          />
        ))}
      </div>
    );
  };

  return (
    <div className="ratings-grid">
      
      {/* Left side: Table of Neighborhood Averages */}
      <div>
        <div className="card" style={{ height: '100%' }}>
          <h2 className="card-title">
            <MapPin size={22} style={{ color: 'var(--primary)' }} />
            Neighborhood Cleanliness Registry
          </h2>
          <p className="stat-label" style={{ marginBottom: '1.25rem' }}>
            Average cleanliness indicators calculated from citizen feedback assessments.
          </p>

          <div style={{ overflowX: 'auto' }}>
            <table className="ratings-table">
              <thead>
                <tr>
                  <th>Neighborhood</th>
                  <th>Average Cleanliness</th>
                  <th>Status Level</th>
                  <th>Reports</th>
                </tr>
              </thead>
              <tbody>
                {neighborhoodStats.map((neighborhood, index) => (
                  <tr key={index}>
                    <td style={{ fontWeight: 600 }}>{neighborhood.name}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ fontWeight: 700, fontSize: '1.1rem' }}>
                          {neighborhood.avgScore !== null ? neighborhood.avgScore : '--'}
                        </span>
                        <StarDisplay score={neighborhood.avgScore} />
                      </div>
                    </td>
                    <td>
                      <span className={`cleanliness-badge ${getCleanlinessClass(neighborhood.avgScore)}`}>
                        {getCleanlinessLabel(neighborhood.avgScore)}
                      </span>
                    </td>
                    <td style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                      {neighborhood.totalRatings} ratings
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Right side: Interactive Form & Comments history */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        
        {/* Rating Submission Card */}
        <div className="card">
          <h3 className="card-title">
            <Star size={20} style={{ color: '#fbbf24', fill: '#fbbf24' }} />
            Submit a Cleanliness Rating
          </h3>
          
          {successBanner && (
            <div className="alert-success" style={{ margin: '0.5rem 0 1rem 0' }}>
              <span>Cleanliness review submitted successfully!</span>
            </div>
          )}

          <form onSubmit={handleSubmitRating} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            
            <div className="form-group">
              <label className="form-label">Neighborhood / Area *</label>
              {!showCustomLocation ? (
                <>
                  <select
                    className="form-select"
                    value={selectedLocation}
                    onChange={(e) => setSelectedLocation(e.target.value)}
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
                      placeholder="e.g. West End Sector"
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
                </div>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">Cleanliness Level *</label>
              <div className="stars-input-container">
                {[1, 2, 3, 4, 5].map((starValue) => {
                  const isFilled = hoverRating >= starValue || (!hoverRating && ratingValue >= starValue);
                  return (
                    <button
                      key={starValue}
                      type="button"
                      className={`star-input-btn ${isFilled ? 'filled' : ''}`}
                      onClick={() => setRatingValue(starValue)}
                      onMouseEnter={() => setHoverRating(starValue)}
                      onMouseLeave={() => setHoverRating(0)}
                    >
                      <Star size={28} style={{ fill: isFilled ? '#fbbf24' : 'none' }} />
                    </button>
                  );
                })}
              </div>
              <span className="stat-label">
                {ratingValue === 5 && "5 - Spotless / Pristine"}
                {ratingValue === 4 && "4 - Tidy / Swept"}
                {ratingValue === 3 && "3 - Satisfactory / Tolerable"}
                {ratingValue === 2 && "2 - Dusty / Littered"}
                {ratingValue === 1 && "1 - Heavy Litter / Piles of Garbage"}
              </span>
            </div>

            <div className="form-group">
              <label className="form-label">Review / Feedback Comment</label>
              <input
                type="text"
                className="form-input"
                placeholder="What did you observe? (optional)"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
              />
            </div>

            <button type="submit" className="btn-submit" style={{ width: '100%' }}>
              <Send size={16} />
              <span>Submit Rating</span>
            </button>
          </form>
        </div>

        {/* Recent Feedback Reviews Feed */}
        <div className="card">
          <h3 className="card-title">
            <MessageSquare size={18} style={{ color: 'var(--primary)' }} />
            Community Reviews
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', maxHeight: '300px', overflowY: 'auto', paddingRight: '0.25rem' }}>
            {[...ratings].reverse().slice(0, 5).map((rev) => (
              <div key={rev.id} style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem', fontSize: '0.85rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                  <span style={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <MapPin size={12} style={{ color: 'var(--text-muted)' }} />
                    {rev.location}
                  </span>
                  <StarDisplay score={rev.rating} />
                </div>
                <p style={{ color: 'var(--text-medium)', fontStyle: 'italic', margin: '0.25rem 0' }}>
                  "{rev.comment}"
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: '0.75rem', marginTop: '0.25rem' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                    <User size={10} />
                    Verified Citizen
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                    <Calendar size={10} />
                    {rev.date}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
