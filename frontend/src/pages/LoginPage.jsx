// ============================================================
// LoginPage.jsx — User Login
// ============================================================
//
// LEARN: This file handles user authentication.
// It teaches three core React concepts:
//
//   1. Form State (Controlled Inputs)
//      We use useState to hold the email and password values.
//      As the user types, the state updates (onChange).
//      When the form submits, we already have the exact values in state.
//
//   2. HTTP Requests with async/await
//      We call our apiFetch() helper to talk to the backend.
//      We wait for the response, catch any errors, and show a Toast.
//
//   3. Using Context
//      If login succeeds, we call login() from our AuthContext
//      so the rest of the app knows the user is logged in.
// ============================================================

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { apiFetch } from '../api/api';
import { useAuth } from '../context/AuthContext';
import Toast from '../components/Toast';

function LoginPage() {
  // Navigation hook from React Router
  const navigate = useNavigate();
  
  // Context hook — we need the login function
  const { login, isAuthenticated } = useAuth();

  // LEARN: useState to hold our form data ("Controlled Inputs")
  const [formData, setFormData] = useState({ email: '', password: '' });
  
  // State for loading indicator and our custom Toast message
  const [loading, setLoading] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [toastType, setToastType] = useState('info');

  // If already logged in, redirect them away from the login page
  if (isAuthenticated) {
    navigate('/tasks', { replace: true });
    return null;
  }

  // Event Handler: Runs every time the user types in an input field
  function handleChange(event) {
    const { name, value } = event.target;
    // Copy the existing formData object (...), then update the specific field [name]
    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  }

  // Event Handler: Runs when the user clicks 'Login' or presses Enter
  async function handleSubmit(event) {
    // Prevent the browser from refreshing the page (which is the default form behavior)
    event.preventDefault();

    // Basic validation
    if (!formData.email || !formData.password) {
      setToastMsg('Please fill in all fields');
      setToastType('error');
      return;
    }

    setLoading(true);
    
    try {
      // LEARN: Send data to the backend API using our fetch helper
      const response = await apiFetch('/auth/login', {
        method: 'POST',
        body: JSON.stringify(formData)
      });

      // The backend returns a status flag and the user data
      if (response.status === 'success') {
        const userData = response.data.user;
        
        // Save to global AuthContext
        login(userData);
        
        // Let the state update, then redirect to tasks page
        setTimeout(() => {
          navigate('/tasks');
        }, 100);
      } else {
        setToastMsg(response.message || 'Login failed');
        setToastType('error');
      }
    } catch (error) {
      setToastMsg(error.message || 'An error occurred. Is the backend running?');
      setToastType('error');
    } finally {
      // Always stop the loading spinner, success or fail
      setLoading(false);
    }
  }

  return (
    <div className="auth-layout">
      {/* Our custom Toast component. It only shows if toastMsg is not empty. */}
      <Toast 
        message={toastMsg} 
        type={toastType} 
        onDismiss={() => setToastMsg('')} 
      />

      <div className="card text-center">
        <div className="auth-header">
          <h1>☑️ TaskTrackr</h1>
          <p style={{ color: 'var(--color-text-muted)' }}>Welcome back! Please login to continue.</p>
        </div>

        {/* The built-in HTML form element triggers onSubmit */}
        <form onSubmit={handleSubmit}>
          
          <div className="form-group text-left">
            <label className="form-label">Email</label>
            <input
              type="email"
              name="email"                    // Ties to formData.email
              value={formData.email}          // Reads from state
              onChange={handleChange}         // Updates state on type
              className="form-input"
              placeholder="Enter your email"
            />
          </div>

          <div className="form-group text-left" style={{ marginBottom: '2rem' }}>
            <label className="form-label">Password</label>
            <input
              type="password"
              name="password"                 // Ties to formData.password
              value={formData.password}       // Reads from state
              onChange={handleChange}         // Updates state on type
              className="form-input"
              placeholder="Enter your password"
            />
          </div>

          <button 
            type="submit" 
            className="btn btn-primary" 
            disabled={loading}
          >
            {loading ? '⏳ Logging in...' : 'Login'}
          </button>
        </form>

        <div style={{ marginTop: '1.5rem', fontSize: '0.875rem' }}>
          <p style={{ color: 'var(--color-text-muted)' }}>
            Don't have an account?{' '}
            {/* LEARN: React Router Link is like an <a> tag without full page reloads */}
            <Link to="/register" className="auth-link">
              Register here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;