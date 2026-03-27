// ============================================================
// RegisterPage.jsx — New User Registration
// ============================================================
//
// LEARN: This is very similar to LoginPage, but with more fields
// and some frontend validation (checking password length).
// ============================================================

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { apiFetch } from '../api/api';
import Toast from '../components/Toast';

function RegisterPage() {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({ 
    name: '', 
    email: '', 
    password: '', 
    confirmPassword: '' 
  });
  
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ msg: '', type: 'info' });

  function showToast(msg, type = 'error') {
    setToast({ msg, type });
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    
    // 1. Frontend Validation
    if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
      showToast('Please fill in all fields', 'error');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      showToast('Passwords do not match', 'error');
      return;
    }

    if (formData.password.length < 8) {
      showToast('Password must be at least 8 characters', 'error');
      return;
    }

    setLoading(true);
    
    // 2. API Request
    try {
      const response = await apiFetch('/auth/register', {
        method: 'POST',
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password
        })
      });

      if (response.status === 'success') {
        showToast('Registration successful! Please login.', 'success');
        // Wait 1.5 seconds so they can see the success toast, then redirect
        setTimeout(() => navigate('/login'), 1500);
      } else {
        showToast(response.message || 'Registration failed', 'error');
      }
    } catch (error) {
      showToast(error.message || 'An error occurred. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-layout">
      <Toast 
        message={toast.msg} 
        type={toast.type} 
        onDismiss={() => setToast({ msg: '', type: 'info' })} 
      />

      <div className="card text-center">
        <div className="auth-header">
          <h1>Create Account</h1>
          <p style={{ color: 'var(--color-text-muted)' }}>Join TaskTrackr and boost your productivity!</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group text-left">
            <label className="form-label">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="form-input"
              placeholder="Enter your name"
            />
          </div>

          <div className="form-group text-left">
            <label className="form-label">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="form-input"
              placeholder="Enter your email"
            />
          </div>

          <div className="form-group text-left">
            <label className="form-label">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="form-input"
              placeholder="Create a password"
            />
          </div>

          <div className="form-group text-left" style={{ marginBottom: '2rem' }}>
            <label className="form-label">Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="form-input"
              placeholder="Confirm your password"
            />
          </div>

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? '⏳ Creating account...' : 'Register'}
          </button>
        </form>

        <div style={{ marginTop: '1.5rem', fontSize: '0.875rem' }}>
          <p style={{ color: 'var(--color-text-muted)' }}>
            Already have an account?{' '}
            <Link to="/login" className="auth-link">
              Login here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default RegisterPage;