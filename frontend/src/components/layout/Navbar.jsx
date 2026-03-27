// ============================================================
// Navbar.jsx — Top Navigation Bar
// ============================================================
//
// LEARN: This component uses the useAuth() context hook
// to access the user's name and the logout function!
//
// It also uses React Router's <Link> and <NavLink> components
// to navigate between pages without refreshing the browser.
// ============================================================

import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    // 1. Clear state and localStorage
    logout();
    
    // 2. Redirect back to login page
    navigate('/login');
  }

  // Fallback in case user data is missing
  const firstName = user?.name ? user.name.split(' ')[0] : 'User';

  return (
    <nav className="navbar">
      
      {/* Brand / Logo */}
      <div className="nav-brand">
        <span style={{ marginRight: '8px' }}>☑️</span>
        TaskTrackr
      </div>

      {/* Navigation Links */}
      {/* 
        LEARN: NavLink automatically adds the class 'active' when you 
        are currently on that page. We styled .active in index.css! 
      */}
      <div className="nav-links">
        <NavLink 
          to="/tasks" 
          className={({ isActive }) => `nav-btn ${isActive ? 'active' : ''}`}
        >
          📋 Tasks
        </NavLink>

        <NavLink 
          to="/focus" 
          className={({ isActive }) => `nav-btn ${isActive ? 'active' : ''}`}
        >
          ⏱️ Focus
        </NavLink>
        
        <NavLink 
          to="/history" 
          className={({ isActive }) => `nav-btn ${isActive ? 'active' : ''}`}
        >
          📈 History
        </NavLink>
      </div>

      {/* User Actions (Logout) */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <span style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
          Hi, <strong>{firstName}</strong>
        </span>
        <button 
          onClick={handleLogout} 
          className="btn btn-outline" 
          style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}
        >
          Logout
        </button>
      </div>

    </nav>
  );
}

export default Navbar;
