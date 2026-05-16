import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getCurrentUser } from '../utils/auth';

const Dashboard = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const currentUser = getCurrentUser();
    setUser(currentUser);
  }, []);

  if (!user) return <div className="page-wrapper container animate-fade-in">Loading...</div>;

  return (
    <div className="page-wrapper container animate-fade-in" style={{ paddingBottom: '2rem' }}>
      <div className="glass-panel mb-4" style={{ padding: '3rem 2rem', background: 'linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%)', border: 'none', boxShadow: '0 10px 30px -10px rgba(56, 189, 248, 0.3)' }}>
        <h2 className="mb-1 text-gradient-primary" style={{ fontSize: '2.5rem', color: '#0f172a' }}>Welcome back, {user.name.split(' ')[0]}! 👋</h2>
        <p style={{ fontSize: '1.1rem', color: '#475569' }}>Ready to start collaborating and sharing your knowledge today?</p>
      </div>

      <h3 className="mb-3 text-gradient">Quick Navigation</h3>
      <div className="grid-2 mb-4">
        <Link to="/profile" className="glass-card" style={{ padding: '2rem', textDecoration: 'none', color: 'inherit', display: 'flex', alignItems: 'center', gap: '1.5rem', background: 'white' }}>
          <div style={{ fontSize: '2.5rem', background: '#eff6ff', padding: '1rem', borderRadius: '16px', boxShadow: '0 4px 6px -1px rgba(59, 130, 246, 0.1)' }}>👤</div>
          <div>
            <h4 className="mb-1 text-gradient" style={{ color: '#3b82f6' }}>My Profile</h4>
            <p style={{ fontSize: '0.95rem', margin: 0, color: 'var(--text-secondary)' }}>View and update your personal details and listed skills.</p>
          </div>
        </Link>
        
        <Link to="/explore" className="glass-card" style={{ padding: '2rem', textDecoration: 'none', color: 'inherit', display: 'flex', alignItems: 'center', gap: '1.5rem', background: 'white' }}>
          <div style={{ fontSize: '2.5rem', background: '#fdf2f8', padding: '1rem', borderRadius: '16px', boxShadow: '0 4px 6px -1px rgba(251, 113, 133, 0.1)' }}>🔍</div>
          <div>
            <h4 className="mb-1 text-gradient-primary" style={{ color: '#fb7185' }}>Explore Students</h4>
            <p style={{ fontSize: '0.95rem', margin: 0, color: 'var(--text-secondary)' }}>Find other students to collaborate with based on their skills.</p>
          </div>
        </Link>
      </div>

      <h3 className="mb-3 text-gradient">Your Skills Summary</h3>
      <div className="grid-2">
        <div className="glass-card" style={{ padding: '2rem', borderTop: '4px solid #3b82f6', background: 'white' }}>
          <h4 className="mb-3" style={{ color: '#1e293b' }}>Skills You Have</h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
            {user.skillsHave?.length > 0 ? (
              user.skillsHave.map((skill, i) => (
                <span key={i} className="badge badge-primary">{skill}</span>
              ))
            ) : (
              <p style={{ color: 'var(--text-secondary)' }}>No skills listed</p>
            )}
          </div>
        </div>

        <div className="glass-card" style={{ padding: '2rem', borderTop: '4px solid #10b981', background: 'white' }}>
          <h4 className="mb-3" style={{ color: '#1e293b' }}>Skills You Want</h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
            {user.skillsWant?.length > 0 ? (
              user.skillsWant.map((skill, i) => (
                <span key={i} className="badge badge-secondary" style={{ background: '#ecfdf5', color: '#10b981', border: '2px solid #a7f3d0' }}>{skill}</span>
              ))
            ) : (
              <p style={{ color: 'var(--text-secondary)' }}>No skills listed</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
