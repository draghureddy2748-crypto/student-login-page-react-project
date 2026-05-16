import React from 'react';

const SkillCard = ({ title, skills, type = 'have' }) => {
  const isHave = type === 'have';
  
  return (
    <div className="glass-card" style={{ padding: '1.5rem', height: '100%', background: 'white' }}>
      <h3 className="mb-2" style={{ color: isHave ? '#3b82f6' : '#10b981' }}>
        {title}
      </h3>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
        {skills && skills.length > 0 ? (
          skills.map((skill, index) => (
            <span key={index} className={`badge ${isHave ? 'badge-primary' : 'badge-secondary'}`} style={!isHave ? { background: '#ecfdf5', color: '#10b981', border: '2px solid #a7f3d0' } : {}}>
              {skill.trim()}
            </span>
          ))
        ) : (
          <p style={{ fontSize: '0.9rem', color: '#64748b' }}>No skills listed yet.</p>
        )}
      </div>
    </div>
  );
};

export default SkillCard;
