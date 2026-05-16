import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { loginUser } from '../utils/auth';
import authImage from '../assets/images/auth_creative.png';

const Login = ({ setIsLoggedIn }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.email || !formData.password) {
      setError('Please fill in all fields');
      return;
    }

    const result = loginUser(formData.email, formData.password);
    
    if (result.success) {
      setIsLoggedIn(true);
      navigate('/dashboard');
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="auth-container animate-fade-in" style={{ padding: '0', background: 'var(--bg-primary)' }}>
      <div className="auth-box">
        <div className="auth-form-side">
          <div className="mb-4">
            <Link to="/" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-primary)', fontWeight: '800', fontSize: '1.5rem', marginBottom: '2rem' }}>
              <div style={{ width: '32px', height: '32px', background: 'var(--primary-color)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '1.2rem' }}>S</div>
              SkillSwap
            </Link>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Welcome Back</h2>
            <p style={{ color: 'var(--text-secondary)' }}>Log in to continue your learning journey.</p>
          </div>
          
          {error && <div className="form-error mb-3 animate-fade-in">{error}</div>}
          
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Email Address</label>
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
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <label className="form-label" style={{ marginBottom: 0 }}>Password</label>
                <a href="#" style={{ fontSize: '0.85rem', color: 'var(--primary-color)', textDecoration: 'none', fontWeight: '500' }}>Forgot password?</a>
              </div>
              <input 
                type="password" 
                name="password" 
                className="form-input" 
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="btn btn-primary btn-block mt-4" style={{ padding: '1rem' }}>
              Sign In
            </button>
          </form>
          
          <p className="mt-4 text-center" style={{ fontSize: '0.95rem' }}>
            Don't have an account? <Link to="/signup" style={{ color: 'var(--primary-color)', fontWeight: '700', textDecoration: 'none' }}>Sign up</Link>
          </p>
        </div>
        
        <div className="auth-image-side" style={{ backgroundImage: `url(${authImage})` }}>
          <div style={{ position: 'absolute', bottom: '3rem', left: '3rem', right: '3rem', background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(10px)', padding: '2rem', borderRadius: '24px', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}>
            <p style={{ fontStyle: 'italic', color: 'var(--text-primary)', fontSize: '1.1rem', marginBottom: '1rem', fontWeight: '500' }}>
              "SkillSwap helped me find a mentor for React, and in return, I helped them with Python. It's the best way to learn!"
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--secondary-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold' }}>J</div>
              <div>
                <h4 style={{ margin: 0, fontSize: '1rem', color: 'var(--text-primary)' }}>Jessica M.</h4>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Computer Science Student</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Login;
