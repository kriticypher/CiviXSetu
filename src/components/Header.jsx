import React from 'react';
import { LayoutDashboard, FileText, PlusCircle, Star, Building2, UserCircle } from 'lucide-react';

export default function Header({ activeTab, setActiveTab }) {
  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
    { id: 'feed', label: 'Community Feed', icon: <FileText size={18} /> },
    { id: 'report', label: 'Report Issue', icon: <PlusCircle size={18} /> },
    { id: 'ratings', label: 'Area Ratings', icon: <Star size={18} /> },
    { id: 'profile', label: 'My Profile', icon: <UserCircle size={18} /> },
  ];

  return (
    <header className="header-wrapper">
      <div className="header-container">
        <a href="#/" className="logo-section" onClick={() => setActiveTab('dashboard')}>
          <div className="logo-icon">
            <Building2 size={32} strokeWidth={2.5} />
          </div>
          <div>
            <h1 className="logo-text">CivixSetu</h1>
            <span className="logo-tagline">Civic Issue & Cleanliness Tracker</span>
          </div>
        </a>

        <nav className="nav-tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
