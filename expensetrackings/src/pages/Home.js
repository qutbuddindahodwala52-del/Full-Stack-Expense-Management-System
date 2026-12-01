import React from 'react';
import { Link } from 'react-router-dom';
import { Wallet, TrendingUp, BarChart3, Shield } from "lucide-react";
import "../style.css";

const Home = () => {
  return (
    <div className="landing-wrapper">
      <nav className="landing-nav">
        <div style={{ display: "flex", alignItems: "center", gap: "10px", fontWeight: "bold", fontSize: "22px", color: "#1e3a8a" }}>
          <Wallet size={28} /> ExpenseTracker
        </div>
        <Link to="/login">
          <button style={{ background: "transparent", border: "2px solid #1e3a8a", color: "#1e3a8a", fontWeight: "600", padding: "10px 24px", borderRadius: "8px", cursor: "pointer" }}>
            Log In
          </button>
        </Link>
      </nav>

      <div className="landing-hero">
        <h1 className="landing-title">
          Master Your <span style={{ color: "#3b82f6" }}>Finances</span>
        </h1>
        <p style={{ fontSize: "1.2rem", color: "#64748b", marginBottom: "30px", maxWidth: "600px" }}>
          Track your income and expenses with ease. Gain powerful insights and take control of your financial future today.
        </p>
        <div style={{ display: "flex", gap: "15px", justifyContent: "center" }}>
          <Link to="/signup">
            <button className="landing-btn">Get Started Free</button>
          </Link>
          <Link to="/login">
            <button style={{ background: "white", color: "#1e3a8a", padding: "15px 40px", fontSize: "1.1rem", borderRadius: "50px", fontWeight: "600", border: "2px solid #1e3a8a", cursor: "pointer" }}>
              Sign In
            </button>
          </Link>
        </div>
      </div>

      <div className="features-row">
        <div className="feature-card">
          <div style={{ color: "#10b981", marginBottom: "15px" }}><TrendingUp size={32} /></div>
          <h3>Track Everything</h3>
          <p>Log daily income and expenses in seconds with an intuitive interface.</p>
        </div>
        <div className="feature-card">
          <div style={{ color: "#3b82f6", marginBottom: "15px" }}><BarChart3 size={32} /></div>
          <h3>Visual Insights</h3>
          <p>Understand your spending patterns with beautiful charts and graphs.</p>
        </div>
        <div className="feature-card">
          <div style={{ color: "#8b5cf6", marginBottom: "15px" }}><Shield size={32} /></div>
          <h3>Secure & Private</h3>
          <p>Your financial data is encrypted and stored securely.</p>
        </div>
      </div>
    </div>
  );
};

export default Home;