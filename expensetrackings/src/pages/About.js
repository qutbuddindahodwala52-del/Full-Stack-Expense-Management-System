import React from 'react';
import { ArrowLeft, Globe } from 'lucide-react'; // Using Globe as a generic icon
import { useNavigate } from 'react-router-dom';

const About = () => {
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: '100vh', background: 'var(--card-bg)', color: 'var(--text-main)', display: 'flex', flexDirection: 'column' }}>
      
      {/* Navigation Header */}
      <div className="container" style={{ padding: '20px', display: 'flex', alignItems: 'center' }}>
        <button 
          onClick={() => navigate('/')} 
          className="btn-icon" 
          style={{ marginRight: '15px' }}
        >
          <ArrowLeft size={24} />
        </button>
        <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-secondary)' }}>Back to Home</span>
      </div>

      {/* Main Content Content */}
      <div className="container" style={{ maxWidth: '900px', padding: '40px 20px', flex: 1 }}>
        
        {/* Small "About Us" Label */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
          <Globe size={20} color="#3b82f6" /> {/* Blue icon color */}
          <span style={{ color: '#3b82f6', fontWeight: '600', fontSize: '16px' }}>About Us</span>
        </div>

        {/* Big Serif Heading */}
        <h1 style={{ 
          fontFamily: "Georgia, 'Times New Roman', Times, serif", // Serif font stack
          fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', // Responsive huge text
          fontWeight: '400',
          lineHeight: '1.1',
          marginBottom: '30px',
          color: 'var(--text-main)'
        }}>
          At ExpenseTracker, our mission is to democratize financial freedom and budgeting one wallet at a time.
        </h1>

        {/* Body Text */}
        <p style={{ 
          fontSize: '1.1rem', 
          lineHeight: '1.6', 
          color: 'var(--text-secondary)',
          maxWidth: '650px' 
        }}>
          We’re a user-friendly version of complex financial software. Because when you have the freedom to track, analyze yourself, and save money effectively, the impossible becomes business as usual.
        </p>

      </div>
    </div>
  );
};

export default About;