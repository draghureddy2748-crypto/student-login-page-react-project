import React from 'react';
import { Link } from 'react-router-dom';
import heroImage from '../assets/images/hero_creative.png';
import shareImage from '../assets/images/share_creative.png';
import learnImage from '../assets/images/learn_creative.png';

const Home = () => {
  return (
    <div style={{ width: '100%' }}>
      
      {/* Hero Section */}
      <section style={{ 
        minHeight: '100vh', 
        paddingTop: '120px', 
        paddingBottom: '4rem',
        background: 'linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%)',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Floating clouds/bg elements could go here */}
        <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', zIndex: 10 }}>
          <div className="badge badge-primary mb-3 animate-fade-in" style={{ animationDelay: '0.1s', background: 'white', color: '#3b82f6', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}>
            Join the creative network
          </div>
          
          <h1 className="mb-4 animate-fade-in" style={{ fontSize: '4.5rem', lineHeight: '1.1', maxWidth: '800px', color: '#0f172a', animationDelay: '0.2s' }}>
            Elevate Your Skills with <span style={{ color: '#3b82f6' }}>SkillSwap</span>
          </h1>
          
          <p className="mb-4 animate-fade-in" style={{ fontSize: '1.3rem', maxWidth: '650px', color: '#475569', animationDelay: '0.3s' }}>
            The ultimate platform for students to connect, collaborate, and exchange knowledge. 
            Share what you know, learn what you don't, and build your future together.
          </p>
          
          <div className="flex gap-2 animate-fade-in" style={{ justifyContent: 'center', animationDelay: '0.4s' }}>
            <Link to="/signup" className="btn btn-primary" style={{ padding: '1.2rem 3rem', fontSize: '1.2rem' }}>
              Get Started Free
            </Link>
            <Link to="/login" className="btn btn-secondary" style={{ padding: '1.2rem 3rem', fontSize: '1.2rem', background: 'rgba(255,255,255,0.8)' }}>
              Login
            </Link>
          </div>

          <div className="mt-4 animate-float" style={{ marginTop: '4rem', animationDuration: '8s', animationDelay: '0.5s', width: '100%', maxWidth: '800px' }}>
            <img src={heroImage} alt="Floating island illustration" style={{ width: '100%', height: 'auto', filter: 'drop-shadow(0 20px 30px rgba(0,0,0,0.15))' }} />
          </div>
        </div>
      </section>
      
      {/* Share Section */}
      <section style={{ padding: '8rem 0', background: 'white' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', gap: '4rem', flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 400px', order: 2 }}>
            <h2 className="mb-2" style={{ fontSize: '3rem', color: '#fb7185' }}>Share Skills</h2>
            <p className="mb-4" style={{ fontSize: '1.2rem' }}>Teach others the skills you've mastered and help your peers grow. Expand your own understanding by explaining concepts to others.</p>
            <Link to="/explore" className="btn btn-secondary" style={{ color: '#fb7185', borderColor: '#fb7185' }}>See who needs your skills →</Link>
          </div>
          <div style={{ flex: '1 1 400px', order: 1 }} className="animate-bob">
            <img src={shareImage} alt="Collaborating on a cloud" style={{ width: '100%', height: 'auto', borderRadius: '32px', boxShadow: '0 20px 40px rgba(251, 113, 133, 0.2)' }} />
          </div>
        </div>
      </section>

      {/* Learn Section */}
      <section style={{ padding: '8rem 0', background: '#f8fafc' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', gap: '4rem', flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 400px', order: 1 }}>
            <h2 className="mb-2" style={{ fontSize: '3rem', color: '#10b981' }}>Learn New Things</h2>
            <p className="mb-4" style={{ fontSize: '1.2rem' }}>Find students who can teach you the skills you need for your next big project. Accelerate your learning curve through 1-on-1 peer mentoring.</p>
            <Link to="/signup" className="btn btn-primary" style={{ background: '#10b981', boxShadow: '0 8px 20px -6px rgba(16, 185, 129, 0.5)' }}>Start Learning Today</Link>
          </div>
          <div style={{ flex: '1 1 400px', order: 2 }} className="animate-float">
            <img src={learnImage} alt="Rocket ship taking off" style={{ width: '100%', height: 'auto', borderRadius: '32px', boxShadow: '0 20px 40px rgba(16, 185, 129, 0.2)' }} />
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
