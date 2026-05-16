import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { logoutUser } from '../utils/auth';

const Navbar = ({ isLoggedIn, setIsLoggedIn }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logoutUser();
    setIsLoggedIn(false);
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <nav className="navbar" style={{ background: scrolled ? 'rgba(255, 255, 255, 0.95)' : 'rgba(255, 255, 255, 0.8)', boxShadow: scrolled ? '0 4px 20px rgba(0, 0, 0, 0.05)' : 'none', borderBottom: scrolled ? '1px solid rgba(0,0,0,0.05)' : '1px solid transparent' }}>
      <div className="container navbar-container">
        <Link to="/" className="navbar-logo" style={{ gap: '0.8rem', color: '#0f172a' }}>
          <div style={{ width: '32px', height: '32px', background: '#3b82f6', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '1.2rem', fontWeight: 'bold' }}>S</div>
          <span>Skill</span>Swap
        </Link>
        <div className="navbar-links">
          {isLoggedIn ? (
            <>
              <Link to="/dashboard" className={`navbar-link ${isActive('/dashboard')}`} style={{ color: isActive('/dashboard') ? '#3b82f6' : '#64748b' }}>Dashboard</Link>
              <Link to="/explore" className={`navbar-link ${isActive('/explore')}`} style={{ color: isActive('/explore') ? '#3b82f6' : '#64748b' }}>Explore</Link>
              <Link to="/messages" className={`navbar-link ${isActive('/messages')}`} style={{ color: isActive('/messages') ? '#3b82f6' : '#64748b' }}>Messages</Link>
              <Link to="/profile" className={`navbar-link ${isActive('/profile')}`} style={{ color: isActive('/profile') ? '#3b82f6' : '#64748b' }}>Profile</Link>
              <button onClick={handleLogout} className="btn btn-secondary" style={{ padding: '0.5rem 1.2rem', fontSize: '0.9rem', marginLeft: '1rem', background: '#f1f5f9', color: '#ef4444', borderColor: 'transparent' }}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className={`navbar-link ${isActive('/login')}`} style={{ color: isActive('/login') ? '#3b82f6' : '#64748b' }}>Login</Link>
              <Link to="/signup" className="btn btn-primary" style={{ padding: '0.6rem 1.5rem', fontSize: '0.95rem', marginLeft: '1rem' }}>
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
