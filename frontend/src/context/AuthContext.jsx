// ============================================================
// AuthContext.jsx — Authentication Context
// ============================================================
//
// LEARN: React Context lets you share data across many components
// without passing it as props at every level.
//
// The "prop-drilling problem" this solves:
//   Without Context: App → Navbar → <user prop> → LogoutButton
//   With Context:    Any component calls useAuth() and gets user directly
//
// How Context works:
//   1. createContext()        — creates the "channel"
//   2. <AuthProvider>         — wraps the app and provides the data
//   3. useContext(AuthContext) — any component reads from the channel
//
// We also export a custom hook called useAuth() so components
// don't have to import both useContext AND AuthContext every time.
// ============================================================

import React, { createContext, useContext, useState } from 'react';

// Step 1: Create the context.
// Think of this as creating a "variable" visible to the whole app.
const AuthContext = createContext(null);

// Step 2: Create the Provider component.
// This component wraps the entire app (in App.jsx) and makes
// the auth data available to every child component.
//
// LEARN: This is a regular React component that accepts children as a prop.
// It uses useState to manage the logged-in user.
export function AuthProvider({ children }) {
  // LEARN: useState — initialize user from localStorage so login persists on refresh
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // LEARN: isAuthenticated is derived state — we don't need separate useState for it.
  // It's simply true when user is not null.
  const isAuthenticated = user !== null;

  // Called after a successful login API response
  // Saves the user to state AND to localStorage (so refresh still works)
  function login(userData) {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
    localStorage.setItem('token', userData.id); // Simple session token
  }

  // Called when user clicks logout
  // Clears state and localStorage
  function logout() {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  }

  // The value object is what all consumers of this context will receive
  const value = {
    user,           // The logged-in user object (or null)
    isAuthenticated, // Boolean — is someone logged in?
    login,          // Function to call after successful login
    logout,         // Function to call on logout
  };

  // Step 3: Provide the value to all children via <AuthContext.Provider>
  // Every component inside <AuthProvider> can now read this value.
  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

// Step 4: Custom hook — makes consuming the context clean and simple
//
// LEARN: A custom hook is just a function that calls other hooks.
// Instead of writing: const { user } = useContext(AuthContext);
// Components can simply write: const { user } = useAuth();
//
// It also protects against using the context outside the provider.
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside an <AuthProvider>');
  }
  return context;
}
