import React, { useState } from 'react';
import {
  User,
  MapPin,
  Award,
  Activity,
  Star,
  CheckCircle,
  Recycle,
  Droplets,
  Users,
  Zap,
  Edit3,
  Share2,
  TrendingUp,
  Package,
  ChevronRight
} from 'lucide-react';

// Mock user profile data
const initialProfile = {
  name: "Alex Sharma",
  title: "Certified Urban Sentinel & Community Lead",
  location: "Mumbai, MH",
  badges: ["Platinum Contributor", "Top 5% Local Scout"],
  civicScore: 847,
  scorePercentile: "top 2%",
  totalIssuesReported: 38,
  totalResolved: 31,
  upvotesReceived: 214,
  rating: 4.6,
  impactKg: 980,
  currentRank: "Guardian",
  nextRank: "Ambassador",
  pointsToNextRank: 153,
  nextRankPoints: 1000,
  currentPoints: 847,
  recentActivity: [
    { action: "Garbage Dump Reported", location: "Industrial East", status: "Resolved" },
    { action: "Pothole Verified", location: "Skyline Plaza", status: "Resolved" },
    { action: "Street Light Reported", location: "Old Town", status: "Pending" },
    { action: "Cleanliness Rating", location: "Green Valley Central", status: "Submitted" },
  ],
  stewardshipBadges: [
    { name: "Clean Crusader", icon: <Recycle size={22} />, earned: true },
    { name: "Aqua Guard", icon: <Droplets size={22} />, earned: true },
    { name: "Unity Lead", icon: <Users size={22} />, earned: true },
    { name: "Eco Torch", icon: <Zap size={22} />, earned: false },
  ]
};

export default function UserProfile({ issues }) {
  const [profile, setProfile] = useState(initialProfile);
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(profile.name);
  const [editTitle, setEditTitle] = useState(profile.title);
  const [editLocation, setEditLocation] = useState(profile.location);
  const [saved, setSaved] = useState(false);

  const scoreProgress = Math.round((profile.currentPoints / profile.nextRankPoints) * 100);

  // Score color based on value
  const getScoreColor = (score) => {
    if (score >= 800) return '#dc2626';
    if (score >= 600) return '#d97706';
    return '#166534';
  };

  const handleSave = () => {
    setProfile(prev => ({ ...prev, name: editName, title: editTitle, location: editLocation }));
    setIsEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const getStatusBadgeStyle = (status) => {
    if (status === 'Resolved') return { background: '#f0fdf4', color: '#16a34a', border: '1px solid #bbf7d0' };
    if (status === 'Pending') return { background: '#fffbeb', color: '#d97706', border: '1px solid #fde68a' };
    return { background: '#eff6ff', color: '#2563eb', border: '1px solid #bfdbfe' };
  };

  return (
    <div style={{ maxWidth: '680px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

      {/* ── Profile Header Card ── */}
      <div className="card" style={{ textAlign: 'center' }}>
        {/* Avatar */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
          <div style={{
            width: '88px', height: '88px', borderRadius: '50%',
            background: 'linear-gradient(135deg, #166534 0%, #15803d 100%)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            border: '3px solid #bbf7d0', boxShadow: '0 4px 16px rgba(22,101,52,0.25)'
          }}>
            <User size={40} color="white" />
          </div>
        </div>

        {!isEditing ? (
          <>
            <h2 style={{ fontFamily: 'var(--font-title)', fontSize: '1.5rem', fontWeight: '800', color: 'var(--text-dark)', marginBottom: '0.25rem' }}>
              {profile.name}
            </h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>{profile.title}</p>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px', marginBottom: '1rem' }}>
              <MapPin size={13} /> {profile.location}
            </p>

            {/* Badge pills */}
            <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
              {profile.badges.map((badge, i) => (
                <span key={i} style={{
                  background: 'var(--primary-light)', color: 'var(--primary-text)',
                  border: '1px solid var(--primary-border)', borderRadius: '50px',
                  fontSize: '0.75rem', fontWeight: '700', padding: '0.25rem 0.8rem',
                  display: 'flex', alignItems: 'center', gap: '4px'
                }}>
                  <Award size={12} /> {badge}
                </span>
              ))}
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button onClick={() => setIsEditing(true)} className="btn-submit" style={{ flex: 1, marginTop: 0 }}>
                <Edit3 size={15} /> Edit Profile
              </button>
              <button className="status-toggle-btn" style={{ flex: 1, justifyContent: 'center' }}>
                <Share2 size={14} /> Share Impact
              </button>
            </div>
          </>
        ) : (
          /* ── Edit Form ── */
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', textAlign: 'left' }}>
            <div className="form-group">
              <label className="form-label">Display Name</label>
              <input className="form-input" value={editName} onChange={e => setEditName(e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Title / Role</label>
              <input className="form-input" value={editTitle} onChange={e => setEditTitle(e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Location</label>
              <input className="form-input" value={editLocation} onChange={e => setEditLocation(e.target.value)} />
            </div>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button onClick={handleSave} className="btn-submit" style={{ flex: 1, marginTop: 0 }}>
                <CheckCircle size={15} /> Save Changes
              </button>
              <button onClick={() => setIsEditing(false)} className="status-toggle-btn" style={{ flex: 1, justifyContent: 'center' }}>
                Cancel
              </button>
            </div>
          </div>
        )}

        {saved && (
          <div className="alert-success" style={{ marginTop: '1rem', marginBottom: 0 }}>
            <CheckCircle size={16} /> Profile updated successfully!
          </div>
        )}
      </div>

      {/* ── Stats Grid ── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.85rem' }}>
        {[
          { label: 'Reports Filed', value: profile.totalIssuesReported, icon: <Activity size={18} />, color: 'var(--primary)' },
          { label: 'Resolved', value: profile.totalResolved, icon: <CheckCircle size={18} />, color: 'var(--success)' },
          { label: 'Upvotes', value: profile.upvotesReceived, icon: <TrendingUp size={18} />, color: '#7c3aed' },
          { label: 'Avg Rating', value: `${profile.rating} ★`, icon: <Star size={18} />, color: '#d97706' },
        ].map((stat, i) => (
          <div key={i} className="card" style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{
              width: '40px', height: '40px', borderRadius: 'var(--radius-md)',
              background: '#f8fafc', border: '1px solid var(--border-color)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', color: stat.color, flexShrink: 0
            }}>
              {stat.icon}
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-title)', fontSize: '1.3rem', fontWeight: '800', color: 'var(--text-dark)', lineHeight: 1.2 }}>
                {stat.value}
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: '500' }}>{stat.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* ── Civic Score Card ── */}
      <div className="card" style={{ background: '#fff9f9', border: '1px solid #fecaca' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
          <div>
            <p style={{ fontSize: '0.72rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>
              Civic Score
            </p>
            <div style={{ fontFamily: 'var(--font-title)', fontSize: '3rem', fontWeight: '900', color: getScoreColor(profile.civicScore), lineHeight: 1.1 }}>
              {profile.civicScore}
            </div>
          </div>
          <div style={{
            background: 'var(--danger-light)', border: '1px solid var(--danger-border)',
            borderRadius: 'var(--radius-md)', padding: '0.5rem 0.85rem',
            fontSize: '0.78rem', fontWeight: '700', color: 'var(--danger)'
          }}>
            RANK #{Math.round(10000 - profile.civicScore * 8)}
          </div>
        </div>
        <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
          You are in the <strong style={{ color: 'var(--danger)' }}>{profile.scorePercentile}</strong> of CivixSetu contributors this month. Excellent stewardship!
        </p>

        {/* Score bar segments */}
        <div style={{ display: 'flex', gap: '4px' }}>
          {[...Array(10)].map((_, i) => (
            <div key={i} style={{
              flex: 1, height: '8px', borderRadius: '4px',
              background: i < Math.round(profile.civicScore / 100) ? 'var(--danger)' : '#fecaca',
              transition: 'all 0.3s ease'
            }} />
          ))}
        </div>
      </div>

      {/* ── Stewardship Badges ── */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3 className="card-title" style={{ margin: 0 }}>
            <Award size={18} style={{ color: 'var(--primary)' }} /> Stewardship Badges
          </h3>
          <button className="status-toggle-btn" style={{ fontSize: '0.78rem', padding: '0.25rem 0.6rem' }}>
            View All <ChevronRight size={12} />
          </button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem' }}>
          {profile.stewardshipBadges.map((badge, i) => (
            <div key={i} style={{
              borderRadius: 'var(--radius-md)',
              padding: '1rem',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem',
              background: badge.earned
                ? 'linear-gradient(135deg, var(--primary) 0%, #15803d 100%)'
                : 'var(--bg-section)',
              border: badge.earned ? '1px solid var(--primary-hover)' : '1px solid var(--border-color)',
              color: badge.earned ? 'white' : 'var(--text-subtle)',
              opacity: badge.earned ? 1 : 0.6,
              transition: 'var(--transition)',
              cursor: badge.earned ? 'default' : 'not-allowed'
            }}>
              <div style={{
                width: '40px', height: '40px', borderRadius: '50%',
                background: badge.earned ? 'rgba(255,255,255,0.2)' : 'var(--border-color)',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                {badge.icon}
              </div>
              <span style={{ fontSize: '0.8rem', fontWeight: '700', textAlign: 'center' }}>{badge.name}</span>
              {!badge.earned && (
                <span style={{ fontSize: '0.68rem', color: 'var(--text-subtle)' }}>Locked</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* ── Recent Activity ── */}
      <div className="card">
        <h3 className="card-title">
          <Activity size={18} style={{ color: 'var(--primary)' }} /> Recent Activity
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {profile.recentActivity.map((item, i) => (
            <div key={i} style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              padding: '0.7rem 0.85rem', borderRadius: 'var(--radius-md)',
              background: 'var(--bg-section)', border: '1px solid var(--border-color)'
            }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                <span style={{ fontSize: '0.88rem', fontWeight: '600', color: 'var(--text-dark)' }}>{item.action}</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '3px' }}>
                  <MapPin size={10} /> {item.location}
                </span>
              </div>
              <span style={{
                fontSize: '0.72rem', fontWeight: '700', padding: '0.2rem 0.55rem',
                borderRadius: '50px', ...getStatusBadgeStyle(item.status)
              }}>
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Total Impact ── */}
      <div className="card" style={{ background: 'var(--primary-light)', border: '1px solid var(--primary-border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{
            width: '52px', height: '52px', borderRadius: 'var(--radius-md)',
            background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
          }}>
            <Package size={24} color="white" />
          </div>
          <div>
            <p style={{ fontSize: '0.78rem', fontWeight: '600', color: 'var(--primary-text)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.2rem' }}>
              Total Impact
            </p>
            <p style={{ fontFamily: 'var(--font-title)', fontSize: '1.8rem', fontWeight: '900', color: 'var(--primary)', lineHeight: 1.1 }}>
              {profile.impactKg.toLocaleString()}kg
            </p>
            <p style={{ fontSize: '0.8rem', color: 'var(--primary-text)', marginTop: '0.15rem' }}>
              Waste removed from public spaces this year
            </p>
          </div>
        </div>
      </div>

      {/* ── Next Rank Progress ── */}
      <div className="card" style={{ background: 'var(--primary)', border: 'none', color: 'white' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
          <div>
            <p style={{ fontSize: '0.72rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.08em', opacity: 0.75, marginBottom: '0.25rem' }}>
              Next Rank Progress
            </p>
            <h3 style={{ fontFamily: 'var(--font-title)', fontSize: '1.5rem', fontWeight: '900', letterSpacing: '-0.5px' }}>
              {profile.nextRank}
            </h3>
          </div>
          <span style={{
            background: 'rgba(255,255,255,0.2)', borderRadius: '50px',
            fontSize: '0.8rem', fontWeight: '700', padding: '0.3rem 0.7rem'
          }}>
            {scoreProgress}%
          </span>
        </div>

        {/* Progress bar */}
        <div style={{ background: 'rgba(255,255,255,0.2)', borderRadius: '8px', height: '8px', margin: '1rem 0', overflow: 'hidden' }}>
          <div style={{
            width: `${scoreProgress}%`, height: '100%',
            background: 'white', borderRadius: '8px',
            transition: 'width 0.5s ease'
          }} />
        </div>

        <p style={{ fontSize: '0.82rem', opacity: 0.85 }}>
          Earn <strong>{profile.pointsToNextRank} more points</strong> to unlock exclusive city planning voting rights.
        </p>

        <button className="btn-submit" style={{
          width: '100%', marginTop: '1rem',
          background: 'rgba(255,255,255,0.18)',
          border: '1px solid rgba(255,255,255,0.3)',
          color: 'white', boxShadow: 'none'
        }}>
          Redeem Rewards
        </button>
      </div>

    </div>
  );
}
