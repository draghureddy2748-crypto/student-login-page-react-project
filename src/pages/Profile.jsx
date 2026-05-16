import React, { useEffect, useState } from 'react';
import { getCurrentUser } from '../utils/auth';
import SkillCard from '../components/SkillCard';

const Profile = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    setUser(getCurrentUser());
  }, []);

  if (!user) return <div className="page-wrapper container animate-fade-in">Loading...</div>;

  return (
    <div className="page-wrapper container animate-fade-in" style={{ paddingBottom: '2rem' }}>
      <div className="glass-panel" style={{ padding: '4rem 2rem', textAlign: 'center', marginBottom: '3rem', position: 'relative', overflow: 'hidden', background: 'white' }}>
        <div style={{ position: 'absolute', top: '-50%', left: '-10%', width: '120%', height: '100%', background: 'radial-gradient(ellipse at bottom, #e0f2fe, transparent 60%)', zIndex: 0 }}></div>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ 
            width: '120px', height: '120px', borderRadius: '50%', 
            background: 'linear-gradient(135deg, #3b82f6, #60a5fa)',
            margin: '0 auto 1.5rem auto', display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '3rem', color: 'white', fontWeight: 'bold',
            boxShadow: '0 10px 25px rgba(59, 130, 246, 0.3)',
            border: '4px solid white'
          }}>
            {user.name.charAt(0).toUpperCase()}
          </div>
          <h2 className="mb-1 text-gradient-primary" style={{ fontSize: '2.5rem', color: '#0f172a' }}>{user.name}</h2>
          <p className="text-secondary" style={{ fontSize: '1.1rem', color: '#64748b' }}>{user.email}</p>
          <p className="mt-4" style={{ maxWidth: '600px', margin: '1.5rem auto 0 auto', fontSize: '1.1rem', lineHeight: '1.6', color: '#475569' }}>
            Passionate student looking to collaborate, share knowledge, and learn new technologies. Always open to new networking opportunities.
          </p>
        </div>
      </div>

      <h3 className="mb-4" style={{ color: '#1e293b' }}>Skill Profile</h3>
      <div className="grid-2">
        <SkillCard title="Skills I Can Teach" skills={user.skillsHave} type="have" />
        <SkillCard title="Skills I Want to Learn" skills={user.skillsWant} type="want" />
      </div>
    </div>
  );
};

export default Profile;
