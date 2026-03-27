// ============================================================
// HistoryPage.jsx — The History & Settings View
// ============================================================
//
// LEARN: This page demonstrates the core "fetch on mount" pattern.
// 1. You hold an empty array in useState.
// 2. Below that, a useEffect with an empty array [] runs once on load.
// 3. Inside the effect, you hit an API endpoint that gives you an array.
// 4. You call setState(array).
// 5. The page re-renders and maps over your array to build a table.
// ============================================================

import React, { useState, useEffect } from 'react';
import { apiFetch } from '../api/api';
import { useAuth } from '../context/AuthContext';

function HistoryPage() {
  const { user } = useAuth();
  
  // Local state for the backend logs table
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);

  // Run immediately once when user clicks the "History" tab
  useEffect(() => {
    async function loadHistory() {
      try {
        setLoading(true);
        // GET array of pomodoro sessions for this user ID
        const response = await apiFetch(`/pomodoro?user_id=${user.id}`);
        setSessions(response.data || []);
      } catch (error) {
        console.error('Could not load history:', error);
      } finally {
        setLoading(false);
      }
    }

    loadHistory();
  }, [user.id]); // Re-run only if user.id somehow changes

  return (
    <div className="container" style={{ paddingTop: '2rem' }}>
      <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: 'var(--radius-lg)' }}>
        <h2 style={{ marginBottom: '1.5rem' }}>⏱️ Focus History</h2>
        
        {loading ? (
          <p>Loading history...</p>
        ) : sessions.length === 0 ? (
          <p style={{ color: 'var(--color-text-muted)' }}>You haven't completed any focus sessions yet.</p>
        ) : (
          <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--color-border)' }}>
                <th style={{ padding: '0.75rem 0' }}>Date</th>
                <th>Type</th>
                <th>Duration</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {/* Loop over every completed session and render a table row */}
              {sessions.map((session) => (
                <tr key={session.id} style={{ borderBottom: '1px solid var(--color-border)' }}>
                  <td style={{ padding: '0.75rem 0' }}>
                    {new Date(session.started_at).toLocaleDateString()}
                  </td>
                  <td>
                    {session.session_type === 'work' ? '💼 Work' : 
                     session.session_type === 'short_break' ? '☕ Break' : '🌴 Long Break'}
                  </td>
                  <td>{session.duration_minutes} min</td>
                  <td>
                    {session.completed === 1 ? (
                      <span style={{ color: 'var(--color-cat-completed)' }}>✅ Completed</span>
                    ) : (
                      <span style={{ color: 'var(--color-text-muted)' }}>⏸ Interrupted</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default HistoryPage;
