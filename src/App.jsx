import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import IssueFeed from './components/IssueFeed';
import ReportForm from './components/ReportForm';
import CleanlinessRatings from './components/CleanlinessRatings';
import UserProfile from './components/UserProfile';
import { initialIssues, initialRatings, initialLocations } from './mockData';

export default function App() {
  // --- LocalStorage State Initialization ---
  const [issues, setIssues] = useState(() => {
    const saved = localStorage.getItem('civixsetu_issues');
    return saved ? JSON.parse(saved) : initialIssues;
  });

  const [ratings, setRatings] = useState(() => {
    const saved = localStorage.getItem('civixsetu_ratings');
    return saved ? JSON.parse(saved) : initialRatings;
  });

  const [locations, setLocations] = useState(() => {
    const saved = localStorage.getItem('civixsetu_locations');
    return saved ? JSON.parse(saved) : initialLocations;
  });

  const [activeTab, setActiveTab] = useState('dashboard');

  // --- LocalStorage Persistence Hooks ---
  useEffect(() => {
    localStorage.setItem('civixsetu_issues', JSON.stringify(issues));
  }, [issues]);

  useEffect(() => {
    localStorage.setItem('civixsetu_ratings', JSON.stringify(ratings));
  }, [ratings]);

  useEffect(() => {
    localStorage.setItem('civixsetu_locations', JSON.stringify(locations));
  }, [locations]);

  // --- Handlers / State Modifiers ---

  // Add a reported civic issue
  const handleAddIssue = (newIssue) => {
    setIssues((prevIssues) => [newIssue, ...prevIssues]);
  };

  // Toggle/Update status (Pending / Resolved)
  const handleUpdateStatus = (issueId, newStatus) => {
    setIssues((prevIssues) =>
      prevIssues.map((issue) =>
        issue.id === issueId ? { ...issue, status: newStatus } : issue
      )
    );
  };

  // Submit cleanliness rating feedback
  const handleAddRating = (newRating) => {
    setRatings((prevRatings) => [...prevRatings, newRating]);
  };

  // Add a new neighborhood to registry
  const handleAddLocation = (newLocationName) => {
    if (!locations.includes(newLocationName)) {
      setLocations((prevLocations) => [...prevLocations, newLocationName]);
    }
  };

  // --- Tab Rendering Switcher ---
  const renderTabContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <Dashboard
            issues={issues}
            ratings={ratings}
            locations={locations}
            setActiveTab={setActiveTab}
          />
        );
      case 'feed':
        return (
          <IssueFeed
            issues={issues}
            locations={locations}
            onUpdateStatus={handleUpdateStatus}
          />
        );
      case 'report':
        return (
          <ReportForm
            locations={locations}
            onAddIssue={handleAddIssue}
            onAddLocation={handleAddLocation}
            setActiveTab={setActiveTab}
          />
        );
      case 'ratings':
        return (
          <CleanlinessRatings
            locations={locations}
            ratings={ratings}
            onAddRating={handleAddRating}
            onAddLocation={handleAddLocation}
          />
        );
      case 'profile':
        return (
          <UserProfile issues={issues} />
        );
      default:
        return (
          <Dashboard
            issues={issues}
            ratings={ratings}
            locations={locations}
            setActiveTab={setActiveTab}
          />
        );
    }
  };

  return (
    <div className="app-container">
      {/* Brand Header & Primary Navigation */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Feature Area */}
      <main className="main-content">
        {renderTabContent()}
      </main>

      {/* Brand Footer */}
      <footer className="app-footer">
        <div className="footer-content">
          <div className="footer-brand">
            CivixSetu — Empowering Civic Cleanliness
          </div>
          <p style={{ fontSize: '0.85rem', margin: '0.5rem 0' }}>
            A lightweight tech bridge linking citizen reporting with urban hygiene insights.
          </p>
          <div className="footer-links">
            <a href="#dashboard" onClick={() => setActiveTab('dashboard')}>Analytics Dashboard</a>
            <a href="#feed" onClick={() => setActiveTab('feed')}>Community Complaints</a>
            <a href="#report" onClick={() => setActiveTab('report')}>Report Issue</a>
            <a href="#ratings" onClick={() => setActiveTab('ratings')}>Hygiene Registry</a>
          </div>
        </div>
        <div style={{ fontSize: '0.75rem', marginTop: '1.5rem', color: '#64748b' }}>
          &copy; {new Date().getFullYear()} CivixSetu. All rights preserved.
        </div>
      </footer>
    </div>
  );
}
