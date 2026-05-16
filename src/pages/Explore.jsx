import React, { useEffect, useState } from 'react';
import { getOtherStudents, connectWithStudent, getCurrentUser } from '../utils/auth';
import emptyImage from '../assets/images/empty.png';

const Explore = () => {
  const [students, setStudents] = useState([]);
  const [connections, setConnections] = useState([]);

  useEffect(() => {
    // In a real app this would be an API call
    setStudents(getOtherStudents());
    const user = getCurrentUser();
    if (user && user.connections) {
      setConnections(user.connections);
    }
  }, []);

  const handleConnect = (studentId) => {
    const success = connectWithStudent(studentId);
    if (success) {
      setConnections([...connections, studentId]);
    }
  };

  return (
    <div className="page-wrapper container animate-fade-in" style={{ paddingBottom: '2rem' }}>
      <div className="mb-4 text-center">
        <h2 className="mb-2 text-gradient-primary" style={{ fontSize: '2.5rem', color: '#0f172a' }}>Explore Students</h2>
        <p className="text-secondary" style={{ fontSize: '1.1rem', color: '#475569' }}>Find peers with the skills you want to learn, or who want to learn what you know!</p>
      </div>

      {students.length === 0 ? (
        <div className="glass-panel text-center animate-fade-in" style={{ padding: '4rem 2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', background: 'white' }}>
          <img src={emptyImage} alt="No students found" style={{ maxWidth: '300px', width: '100%', marginBottom: '2rem', borderRadius: '16px' }} />
          <h3 className="mb-2" style={{ color: '#1e293b' }}>It's a bit quiet here...</h3>
          <p style={{ maxWidth: '400px', color: '#64748b' }}>You're the first one here. Ask your friends to join SkillSwap and start building your network!</p>
        </div>
      ) : (
        <div className="grid-2">
          {students.map(student => {
            const isConnected = connections.includes(student.id);
            
            return (
              <div key={student.id} className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', background: 'white' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem' }}>
                  <div style={{ 
                    width: '60px', height: '60px', borderRadius: '50%', 
                    background: 'linear-gradient(135deg, #e0f2fe, #bae6fd)',
                    border: '2px solid #3b82f6',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.8rem', color: '#3b82f6', fontWeight: 'bold'
                  }}>
                    {student.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h4 style={{ margin: '0 0 0.2rem 0', fontSize: '1.2rem', color: '#1e293b' }}>{student.name}</h4>
                    <p style={{ fontSize: '0.9rem', margin: 0, color: 'var(--text-secondary)' }}>{student.email}</p>
                  </div>
                </div>
                
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div>
                    <span style={{ fontSize: '0.85rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: '600' }}>Can teach</span>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.5rem' }}>
                      {student.skillsHave?.length > 0 ? (
                        student.skillsHave.map((s, i) => <span key={i} className="badge badge-primary">{s}</span>)
                      ) : <span style={{ fontSize: '0.85rem', color: '#64748b' }}>None listed</span>}
                    </div>
                  </div>
                  
                  <div>
                    <span style={{ fontSize: '0.85rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: '600' }}>Wants to learn</span>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.5rem' }}>
                      {student.skillsWant?.length > 0 ? (
                        student.skillsWant.map((s, i) => <span key={i} className="badge badge-secondary" style={{ background: '#ecfdf5', color: '#10b981', border: '2px solid #a7f3d0' }}>{s}</span>)
                      ) : <span style={{ fontSize: '0.85rem', color: '#64748b' }}>None listed</span>}
                    </div>
                  </div>
                </div>
                
                <button 
                  onClick={() => handleConnect(student.id)}
                  disabled={isConnected}
                  className={`btn ${isConnected ? '' : 'btn-primary'} btn-block mt-4`} 
                  style={{ 
                    background: isConnected ? '#f1f5f9' : '',
                    color: isConnected ? '#10b981' : '',
                    border: isConnected ? '2px solid #e2e8f0' : '',
                    cursor: isConnected ? 'default' : 'pointer'
                  }}
                >
                  {isConnected ? '✓ Connected' : 'Connect'}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Explore;
