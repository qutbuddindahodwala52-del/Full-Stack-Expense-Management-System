import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Twitter, Linkedin,Code } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="app-footer" style={{ borderTop: '1px solid var(--border-color)', marginTop: 'auto', background: 'var(--card-bg)' }}>
      <div className="container" style={{ padding: '40px 20px' }}>
        
        {/* Grid Layout */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '40px' }}>
          
          {/* Brand Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--primary)' }}>
              <Code size={24} /> ExpenseTracker
            </div>
            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6', fontSize: '0.95rem' }}>
              Simple, secure, and smart money management built for the modern web. Take control of your financial future today.
            </p>
          </div>

          {/* Quick Links Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <h4 style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--text-main)' }}>Quick Links</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <Link to="/about" style={{ color: 'var(--text-secondary)', textDecoration: 'none', transition: 'color 0.2s' }} onMouseOver={e => e.target.style.color = 'var(--primary)'} onMouseOut={e => e.target.style.color = 'var(--text-secondary)'}>About Us</Link>
              <Link to="/privacy" style={{ color: 'var(--text-secondary)', textDecoration: 'none', transition: 'color 0.2s' }} onMouseOver={e => e.target.style.color = 'var(--primary)'} onMouseOut={e => e.target.style.color = 'var(--text-secondary)'}>Privacy Policy</Link>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-secondary)', textDecoration: 'none', transition: 'color 0.2s' }} onMouseOver={e => e.target.style.color = 'var(--primary)'} onMouseOut={e => e.target.style.color = 'var(--text-secondary)'}>Source Code</a>
            </div>
          </div>

          {/* Socials Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <h4 style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--text-main)' }}>Connect</h4>
            <div style={{ display: 'flex', gap: '15px' }}>
              <a href="#" className="social-icon"><Github size={20} /></a>
              <a href="#" className="social-icon"><Linkedin size={20} /></a>
              <a href="#" className="social-icon"><Twitter size={20} /></a>
            </div>
          </div>

        </div>

        {/* Divider */}
        <div style={{ height: '1px', background: 'var(--border-color)', margin: '30px 0' }}></div>

        {/* Bottom Bar */}
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            Designed & Built with <strong>React</strong>
          </span>
        </div>

      </div>
    </footer>
  );
};

export default Footer;