import React from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  AlertCircle, 
  CheckCircle, 
  MapPin, 
  Star, 
  ThumbsUp,
  Activity,
  ArrowRight
} from 'lucide-react';

export default function Dashboard({ issues, ratings, locations, setActiveTab }) {
  // Calculations
  const totalIssues = issues.length;
  const resolvedIssuesCount = issues.filter(i => i.status === 'Resolved').length;
  const pendingIssuesCount = issues.filter(i => i.status === 'Pending').length;
  const resolutionRate = totalIssues > 0 ? Math.round((resolvedIssuesCount / totalIssues) * 100) : 0;

  const allRatings = ratings.map(r => r.rating);
  const citywideAverage = allRatings.length > 0
    ? (allRatings.reduce((sum, r) => sum + r, 0) / allRatings.length).toFixed(1)
    : "0.0";

  // Calculate stats per location
  const locationStats = locations.map(loc => {
    const locRatings = ratings.filter(r => r.location === loc);
    const avgRating = locRatings.length > 0
      ? parseFloat((locRatings.reduce((sum, r) => sum + r.rating, 0) / locRatings.length).toFixed(1))
      : null;

    const totalLocIssues = issues.filter(i => i.location === loc).length;
    const activeComplaints = issues.filter(i => i.location === loc && i.status === 'Pending').length;

    return {
      name: loc,
      avgRating: avgRating !== null ? avgRating : 0,
      hasRatings: avgRating !== null,
      totalIssues: totalLocIssues,
      activeComplaints
    };
  });

  // Filter locations with ratings
  const locationsWithRatings = locationStats.filter(l => l.hasRatings);

  // Leaderboards
  const cleanestAreas = [...locationsWithRatings].sort((a, b) => b.avgRating - a.avgRating);
  const dirtiestAreas = [...locationsWithRatings].sort((a, b) => a.avgRating - b.avgRating);

  // Urgent Attention Zones: cleanliness average < 3.0 AND has at least 1 active complaint
  const urgentZones = locationStats.filter(l => l.avgRating < 3.0 && l.activeComplaints >= 1);

  // Color helper for rating index
  const getRatingClass = (score) => {
    if (score >= 4.0) return 'good';
    if (score >= 2.5) return 'medium';
    return 'poor';
  };

  return (
    <div className="dashboard-container">
      {/* Quick Statistics Row */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon-wrapper primary">
            <BarChart3 size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-value">{totalIssues}</span>
            <span className="stat-label">Total Issues Reported</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-wrapper success">
            <CheckCircle size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-value">{resolutionRate}%</span>
            <span className="stat-label">Resolution Rate ({resolvedIssuesCount} resolved)</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-wrapper warning">
            <Star size={24} className="star-display" style={{ fill: '#fbbf24', stroke: '#fbbf24' }} />
          </div>
          <div className="stat-info">
            <span className="stat-value">{citywideAverage} <span style={{ fontSize: '1rem', color: '#94a3b8' }}>/ 5</span></span>
            <span className="stat-label">Citywide Cleanliness Score</span>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="dashboard-grid">
        
        {/* Left Column: Urgent Alerts, Rankings, Visual Map */}
        <div className="dashboard-main">
          
          {/* Urgent Attention Flag */}
          <div className="card">
            <h2 className="card-title" style={{ color: 'var(--danger)' }}>
              <AlertCircle size={20} />
              Urgent Attention Zones
            </h2>
            <p className="stat-label" style={{ marginBottom: '1rem' }}>
              Neighborhoods with low cleanliness ratings (&lt; 3.0) and active complaints requiring swift action.
            </p>
            
            <div className="urgent-list">
              {urgentZones.length > 0 ? (
                urgentZones.map((zone, idx) => (
                  <div key={idx} className="urgent-item">
                    <div className="urgent-details">
                      <span className="urgent-location">
                        <MapPin size={16} />
                        {zone.name}
                      </span>
                      <span className="urgent-metrics">
                        Cleanliness Score: <strong>{zone.avgRating} ★</strong> | Active Complaints: <strong>{zone.activeComplaints}</strong>
                      </span>
                    </div>
                    <span className="urgent-badge">Action Required</span>
                  </div>
                ))
              ) : (
                <div className="no-urgent">
                  <ThumbsUp size={32} style={{ color: 'var(--success)', marginBottom: '0.5rem' }} />
                  <p>All monitored neighborhoods are currently maintaining acceptable ratings.</p>
                </div>
              )}
            </div>
          </div>

          {/* Cleanliness Leaderboard */}
          <div className="card">
            <h2 className="card-title">
              <TrendingUp size={20} style={{ color: 'var(--primary)' }} />
              Neighborhood Cleanliness Rankings
            </h2>
            <div className="leaderboard-container">
              {/* Cleanest Panel */}
              <div className="leaderboard-panel cleanest">
                <h3 className="leaderboard-header cleanest">
                  <CheckCircle size={14} /> Cleanest Areas
                </h3>
                <div className="leaderboard-list">
                  {cleanestAreas.slice(0, 3).map((area, idx) => (
                    <div key={idx} className="leaderboard-row">
                      <span className="leaderboard-row-name">{idx + 1}. {area.name}</span>
                      <span className="leaderboard-row-score" style={{ color: 'var(--success)' }}>
                        {area.avgRating} ★
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dirtiest Panel */}
              <div className="leaderboard-panel dirtiest">
                <h3 className="leaderboard-header dirtiest">
                  <AlertCircle size={14} /> Dirtiest / Low Rated
                </h3>
                <div className="leaderboard-list">
                  {dirtiestAreas.slice(0, 3).map((area, idx) => (
                    <div key={idx} className="leaderboard-row">
                      <span className="leaderboard-row-name">{idx + 1}. {area.name}</span>
                      <span className="leaderboard-row-score" style={{ color: 'var(--danger)' }}>
                        {area.avgRating} ★
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Civic Tech Map Visual mockup */}
          <div className="card">
            <h2 className="card-title">
              <Activity size={20} style={{ color: 'var(--primary)' }} />
              Live Civic Health Map
            </h2>
            <p className="stat-label" style={{ marginBottom: '1rem' }}>
              Spatial view of cleanliness flags and complaint concentrations across active wards.
            </p>
            <div className="map-mock-container">
              {/* Green Valley pin */}
              <div className="map-marker clean" style={{ top: '25%', left: '20%' }}>
                <MapPin size={10} style={{ fill: 'currentColor' }} />
                <span>GV Central: 4.7 ★</span>
              </div>
              {/* Skyline pin */}
              <div className="map-marker" style={{ top: '60%', left: '55%' }}>
                <MapPin size={10} style={{ fill: 'currentColor' }} />
                <span>Skyline: 3.7 ★</span>
              </div>
              {/* Industrial East pin */}
              <div className="map-marker urgent" style={{ top: '40%', left: '70%' }}>
                <MapPin size={10} style={{ fill: 'currentColor' }} />
                <span>Ind East (Low Rating): 1.7 ★</span>
              </div>
              {/* Riverside Heights pin */}
              <div className="map-marker clean" style={{ top: '75%', left: '25%' }}>
                <MapPin size={10} style={{ fill: 'currentColor' }} />
                <span>Riverside: 4.3 ★</span>
              </div>
              {/* Old Town pin */}
              <div className="map-marker" style={{ top: '15%', left: '60%' }}>
                <MapPin size={10} style={{ fill: 'currentColor' }} />
                <span>Old Town: 3.3 ★</span>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: Quick actions, summaries, help */}
        <div className="dashboard-sidebar">
          
          <div className="card" style={{ background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-hover) 100%)', color: 'white', border: '1px solid var(--primary-hover)' }}>
            <h3 style={{ fontFamily: 'var(--font-title)', fontSize: '1.4rem', fontWeight: '700', marginBottom: '0.5rem' }}>Report a Civic Issue</h3>
            <p style={{ fontSize: '0.85rem', opacity: 0.85, marginBottom: '1.5rem' }}>
              Spot garbage accumulation, potholes, or broken streetlights? Submit a ticket to report it in your neighborhood instantly.
            </p>
            <button 
              onClick={() => setActiveTab('report')} 
              className="btn-submit" 
              style={{ backgroundColor: 'rgba(255,255,255,0.18)', color: 'white', width: '100%', boxShadow: 'none', border: '1px solid rgba(255,255,255,0.3)', marginTop: 0 }}
            >
              <span>Submit a Report</span>
              <ArrowRight size={16} />
            </button>
          </div>

          <div className="card">
            <h3 className="card-title">Active Complaints</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                <span style={{ color: 'var(--text-muted)' }}>Pending Resolution:</span>
                <span style={{ fontWeight: '700', color: 'var(--warning)' }}>{pendingIssuesCount} issues</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                <span style={{ color: 'var(--text-muted)' }}>Resolved Successfully:</span>
                <span style={{ fontWeight: '700', color: 'var(--success)' }}>{resolvedIssuesCount} issues</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem' }}>
                <span style={{ color: 'var(--text-muted)' }}>Total Submissions:</span>
                <span style={{ fontWeight: '700', color: 'var(--text-dark)' }}>{totalIssues}</span>
              </div>
            </div>
            <button 
              onClick={() => setActiveTab('feed')} 
              className="status-toggle-btn" 
              style={{ width: '100%', marginTop: '1rem', justifyContent: 'center' }}
            >
              View Community Feed
            </button>
          </div>

          <div className="card">
            <h3 className="card-title">Cleanliness Index</h3>
            <p className="stat-label" style={{ marginBottom: '0.75rem' }}>
              Rate the cleanliness of areas to contribute to civic awareness data.
            </p>
            <button 
              onClick={() => setActiveTab('ratings')} 
              className="btn-submit" 
              style={{ width: '100%' }}
            >
              <Star size={16} />
              <span>Rate an Area</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
