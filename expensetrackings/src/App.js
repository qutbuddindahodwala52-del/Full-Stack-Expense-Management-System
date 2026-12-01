import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Pages
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Analytics from './pages/Analytics';
import About from './pages/About';
import Home from './pages/Home';
import History from './pages/History';
// Components
import Footer from './components/Footer';
import PrivacyPolicy from './components/PrivacyPolicy';

// Global Styles
import "./index.css"; 

const App = () => {
  const [user, setUser] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [theme, setTheme] = useState('light');

  // Load User & Theme on startup
  useEffect(() => {
    // Check for logged-in user
    if (localStorage.getItem("user")) {
      const data = JSON.parse(localStorage.getItem("user"));
      setUser(data.user);
    }
    
    // Check for saved theme preference
    const savedTheme = localStorage.getItem("theme") || 'light';
    setTheme(savedTheme);
    document.body.setAttribute('data-theme', savedTheme);
  }, []);

  // Theme Toggle Handler
  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.body.setAttribute('data-theme', newTheme);
  };

  // Logout Handler
  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    setTransactions([]); // Clear sensitive data
  };

  return (
    <Router>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <div style={{ flex: 1 }}>
          <Routes>
            
            {/* MAIN ROUTE: Shows Dashboard if logged in, otherwise Home */}
            <Route path="/" element={
              user ? (
                <Dashboard 
                  user={user} 
                  onLogout={handleLogout} 
                  transactions={transactions} 
                  setTransactions={setTransactions} 
                  theme={theme}
                  toggleTheme={toggleTheme}
                />
              ) : <Home />
            } />
            
            {/* AUTH ROUTES */}
            <Route path="/login" element={
              !user ? <Login onLoginSuccess={setUser} onSwitchToSignup={() => window.location.href='/signup'} /> : <Navigate to="/" />
            } />
            
            <Route path="/signup" element={
              !user ? <Signup onSwitchToLogin={() => window.location.href='/login'} /> : <Navigate to="/" />
            } />
            
            {/* PROTECTED ROUTES */}
            <Route path="/analytics" element={
              user ? <Analytics transactions={transactions} /> : <Navigate to="/login" />
            } />

            <Route path="/history" element={
              user ? <History user={user} transactions={transactions} setTransactions={setTransactions} /> : <Navigate to="/login" />
            } />
            
            {/* STATIC PAGES */}
            <Route path="/about" element={<About />} />
            <Route path="/privacy" element={<PrivacyPolicy onBack={() => window.history.back()} />} />
            
          </Routes>
        </div>
        
        {/* Footer appears on every page */}
        <Footer /> 
      </div>
    </Router>
  );
};

export default App;