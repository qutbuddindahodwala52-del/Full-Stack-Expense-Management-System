import React, { useState } from 'react';
import { Eye, EyeOff, LogIn } from 'lucide-react';
import { apiRequest } from '../api'; 
import "../style.css"; 

const Login = ({ onLoginSuccess, onSwitchToSignup }) => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); setError("");
    try {
      // FIX: Correct path
      const data = await apiRequest("/users/login", "POST", form); 
      if (data.success) {
        localStorage.setItem("user", JSON.stringify(data));
        onLoginSuccess(data.user);
      } else {
        setError(data.message || "Login failed");
      }
    } catch (err) { setError(err.message || "Server error."); } 
    finally { setLoading(false); }
  };

  return (
    <div className="auth-container"><div className="auth-card">
      <div className="auth-header">
        <div style={{ margin: '0 auto 15px', width: 50, height: 50, background: '#dbeafe', color: '#3b82f6', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><LogIn size={24} /></div>
        <h2 className="auth-title">Welcome Back</h2>
        <p className="auth-subtitle">Enter your credentials to access your account</p>
      </div>
      {error && <p style={{ color: 'red', textAlign: 'center', marginBottom: 10 }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <div className="auth-form-group"><label className="auth-label">Email Address</label><input type="email" className="auth-input" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} required /></div>
        <div className="auth-form-group"><label className="auth-label">Password</label>
          <div style={{ position: 'relative' }}><input type={showPass ? "text" : "password"} className="auth-input" value={form.password} onChange={(e) => setForm({...form, password: e.target.value})} required /><button type="button" style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer' }} onClick={() => setShowPass(!showPass)}>{showPass ? <EyeOff size={20} /> : <Eye size={20} />}</button></div>
        </div>
        <button type="submit" className="auth-btn-primary" disabled={loading}>{loading ? "Signing In..." : "Sign In"}</button>
      </form>
      <div className="auth-footer">Don't have an account? <span className="auth-link" onClick={onSwitchToSignup}>Create Account</span></div>
    </div></div>
  );
};
export default Login;