import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { registerUser, loginUser } from '../utils/auth';
import authImage from '../assets/images/auth_creative.png';

const predefinedSkills = [
  "JavaScript", "Python", "React", "Node.js", "Java", 
  "C++", "HTML/CSS", "UI/UX Design", "Data Science", 
  "Machine Learning", "Marketing", "Graphic Design"
];

const Signup = ({ setIsLoggedIn }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    skillsHave: [],
    skillsWant: []
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSkillToggle = (skill, listType) => {
    const list = formData[listType];
    if (list.includes(skill)) {
      setFormData({ ...formData, [listType]: list.filter(s => s !== skill) });
    } else {
      setFormData({ ...formData, [listType]: [...list, skill] });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.password) {
      setError('Please fill in all required fields');
      return;
    }

    const result = registerUser(formData);
    
    if (result.success) {
      // Auto login after signup
      loginUser(formData.email, formData.password);
      setIsLoggedIn(true);
      navigate('/dashboard');
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="auth-container animate-fade-in" style={{ padding: '0', background: 'var(--bg-primary)' }}>
      <div className="auth-box">
        
        <div className="auth-image-side" style={{ backgroundImage: `url(${authImage})` }}>
          <div style={{ position: 'absolute', bottom: '3rem', left: '3rem', right: '3rem', background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(10px)', padding: '2rem', borderRadius: '24px', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}>
            <h3 style={{ color: 'var(--text-primary)', marginBottom: '0.5rem', fontSize: '1.5rem' }}>Join thousands of students</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', margin: 0 }}>
              Start sharing knowledge, building your network, and creating amazing projects together.
            </p>
          </div>
        </div>

        <div className="auth-form-side" style={{ overflowY: 'auto', maxHeight: '100vh', padding: '3rem' }}>
          <div className="mb-4">
            <Link to="/" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-primary)', fontWeight: '800', fontSize: '1.5rem', marginBottom: '2rem' }}>
              <div style={{ width: '32px', height: '32px', background: 'var(--primary-color)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '1.2rem' }}>S</div>
              SkillSwap
            </Link>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Create Account</h2>
            <p style={{ color: 'var(--text-secondary)' }}>Join SkillSwap and start collaborating</p>
          </div>
          
          {error && <div className="form-error mb-3 animate-fade-in">{error}</div>}
          
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Full Name *</label>
              <input 
                type="text" 
                name="name" 
                className="form-input" 
                placeholder="John Doe"
                value={formData.name}
                onChange={handleChange}
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">Email Address *</label>
              <input 
                type="email" 
                name="email" 
                className="form-input" 
                placeholder="you@university.edu"
                value={formData.email}
                onChange={handleChange}
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">Password *</label>
              <input 
                type="password" 
                name="password" 
                className="form-input" 
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
              />
            </div>

            <div className="form-group mt-4">
              <label className="form-label">What skills can you teach?</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {predefinedSkills.map(skill => (
                  <button
                    key={`have-${skill}`}
                    type="button"
                    onClick={() => handleSkillToggle(skill, 'skillsHave')}
                    className={`badge ${formData.skillsHave.includes(skill) ? 'badge-primary' : ''}`}
                    style={{ 
                      background: formData.skillsHave.includes(skill) ? '' : '#f1f5f9',
                      color: formData.skillsHave.includes(skill) ? '' : '#64748b',
                      border: formData.skillsHave.includes(skill) ? '' : '2px solid transparent',
                      cursor: 'pointer',
                      transition: 'all 0.2s'
                    }}
                  >
                    {skill}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">What skills do you want to learn?</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {predefinedSkills.map(skill => (
                  <button
                    key={`want-${skill}`}
                    type="button"
                    onClick={() => handleSkillToggle(skill, 'skillsWant')}
                    className={`badge ${formData.skillsWant.includes(skill) ? 'badge-secondary' : ''}`}
                    style={{ 
                      background: formData.skillsWant.includes(skill) ? '' : '#f1f5f9',
                      color: formData.skillsWant.includes(skill) ? '' : '#64748b',
                      border: formData.skillsWant.includes(skill) ? '' : '2px solid transparent',
                      cursor: 'pointer',
                      transition: 'all 0.2s'
                    }}
                  >
                    {skill}
                  </button>
                ))}
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-block mt-4" style={{ padding: '1rem' }}>
              Sign Up
            </button>
          </form>
          
          <p className="mt-4 text-center" style={{ fontSize: '0.95rem' }}>
            Already have an account? <Link to="/login" style={{ color: 'var(--primary-color)', fontWeight: '700', textDecoration: 'none' }}>Login here</Link>
          </p>
        </div>

      </div>
    </div>
  );
};

export default Signup;
