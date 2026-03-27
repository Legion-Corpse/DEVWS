// ============================================================
// App.jsx — The Root of the React Application
// ============================================================
//
// LEARN: This file configures the overall structure of the app:
//   1. Context Providers (<AuthProvider> and <TaskProvider>)
//      These wrap the app so any component can read user/task data.
//   2. React Router (<BrowserRouter> and <Routes>)
//      This determines which page component to show based on the URL.
//   3. A Protected Route pattern
//      This checks if a user is logged in before showing private pages.
// ============================================================

import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Import our context providers
import { AuthProvider, useAuth } from './context/AuthContext';
import { TaskProvider } from './context/TaskContext';

// Import page components
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import TasksPage from './pages/TasksPage';
import FocusPage from './pages/FocusPage';
import HistoryPage from './pages/HistoryPage';

// Import layout components
import Navbar from './components/layout/Navbar';
import DashboardFooter from './components/layout/DashboardFooter';

// ----------------------------------------------------------------
// ProtectedRoute Component
// ----------------------------------------------------------------
// LEARN: This is a "wrapper" component. It checks if the user is 
// authenticated. If they are, it renders the `children` (the private page).
// If they aren't, it redirects them to the login page.
function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    // Navigate is a component from React Router that redirects the user
    return <Navigate to="/login" replace />;
  }

  // If authenticated, render the layout (Navbar + Content + Footer)
  return (
    <TaskProvider>
      <Navbar />
      <main className="app-content">
        {/* The TaskProvider wraps only the private pages, so tasks are fresh */}
        {children}
      </main>
      <DashboardFooter />
    </TaskProvider>
  );
}

// ----------------------------------------------------------------
// Main App Component
// ----------------------------------------------------------------
function App() {
  return (
    // The AuthProvider goes outside BrowserRouter so the whole app has user state
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Private Routes (Wrapped in ProtectedRoute) */}
          <Route 
            path="/tasks" 
            element={
              <ProtectedRoute>
                <TasksPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/focus" 
            element={
              <ProtectedRoute>
                <FocusPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/history" 
            element={
              <ProtectedRoute>
                <HistoryPage />
              </ProtectedRoute>
            } 
          />

          {/* Default Route: Redirect / to /tasks */}
          <Route path="/" element={<Navigate to="/tasks" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
