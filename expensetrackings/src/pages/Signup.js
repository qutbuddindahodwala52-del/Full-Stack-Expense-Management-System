import React, { useState } from 'react';
import { Eye, EyeOff, UserPlus } from 'lucide-react';
import { apiRequest } from '../api'; 
import { Link } from 'react-router-dom';

const Signup = ({ onSwitchToLogin }) => {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [ui, setUi] = useState({ showPass: false, error: "", success: false, loading: false });
  const [agreed, setAgreed] = useState(false); // Checkbox state

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!agreed) {
      setUi({ ...ui, error: "You must agree to the Privacy Policy." });
      return;
    }

    setUi({ ...ui, loading: true, error: "" });
    try {
      const res = await apiRequest('/users/register', 'POST', form);
      if (res.success) {
        setUi({ ...ui, success: true, loading: false });
        setTimeout(onSwitchToLogin, 1500);
      } else setUi({ ...ui, loading: false, error: res.message || "Signup failed" });
    } catch (err) { setUi({ ...ui, loading: false, error: err.message || "Server error." }); }
  };

  return (
    <div className="auth-container"><div className="auth-card">
      <div className="auth-header">
        <div style={{ margin: '0 auto 15px', width: 50, height: 50, background: '#f3e8ff', color: '#8b5cf6', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><UserPlus size={24} /></div>
        <h2 className="auth-title">Create Account</h2>
      </div>
      
      {ui.error && <p style={{ color: 'red', textAlign: 'center', fontSize: '0.9rem', marginBottom: '10px' }}>{ui.error}</p>}
      {ui.success && <p style={{ color: 'green', textAlign: 'center', marginBottom: '10px' }}>Account created! Redirecting...</p>}
      
      <form onSubmit={handleSubmit}>
        <div className="auth-form-group">
          <label className="auth-label">Full Name</label>
          <input type="text" name="name" className="auth-input" value={form.name} onChange={update} required />
        </div>
        <div className="auth-form-group">
          <label className="auth-label">Email</label>
          <input type="email" name="email" className="auth-input" value={form.email} onChange={update} required />
        </div>
        <div className="auth-form-group">
          <label className="auth-label">Password</label>
          <div style={{ position: 'relative' }}>
            <input type={ui.showPass ? "text" : "password"} name="password" className="auth-input" value={form.password} onChange={update} required />
            <button type="button" style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer' }} onClick={() => setUi({...ui, showPass:!ui.showPass})}>
              {ui.showPass ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
        </div>

        {/* Privacy Policy Checkbox */}
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', margin: '15px 0', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          <input 
            type="checkbox" 
            id="privacyCheck" 
            checked={agreed} 
            onChange={(e) => setAgreed(e.target.checked)}
            style={{ marginTop: '3px', cursor: 'pointer' }}
          />
          <label htmlFor="privacyCheck" style={{ cursor: 'pointer' }}>
            I agree to the <Link to="/privacy" style={{ color: 'var(--primary)', fontWeight: '600' }}>
  Privacy Policy
</Link> and Terms of Service.
          </label>
        </div>

        <button 
          type="submit" 
          className="auth-btn-secondary" 
          disabled={ui.loading || !agreed}
          style={{ opacity: agreed ? 1 : 0.6, cursor: agreed ? 'pointer' : 'not-allowed' }}
        >
          {ui.loading ? "Creating..." : "Create Account"}
        </button>
      </form>
      
      <div className="auth-footer">Already have an account? <span className="auth-link" onClick={onSwitchToLogin}>Sign In</span></div>
    </div></div>
  );
};
export default Signup;