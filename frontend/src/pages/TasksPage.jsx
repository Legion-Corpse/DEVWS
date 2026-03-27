// ============================================================
// TasksPage.jsx — Main Kanban Board Page
// ============================================================
//
// LEARN: This page used to be much more complex. It used to manually
// fetch tasks and hold them in its own state.
//
// Now, those responsibilities have been moved to TaskContext.
// This component is now very "dumb" — it just reads the loading state
// and renders either a spinner or the <TaskBoard />.
// ============================================================

import React from 'react';
import TaskBoard from '../components/tasks/TaskBoard';
import { useTaskContext } from '../context/TaskContext';

function TasksPage() {
  // LEARN: We call our custom hook to get the loading and error states
  // We don't even need to ask for `tasks` here because we don't render them directly
  const { loading, error } = useTaskContext();

  // Show a loading state while the initial API call finishes
  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '4rem' }}>
        <p>⏳ Loading tasks...</p>
      </div>
    );
  }

  // Show an error if the backend is down
  if (error) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '4rem', color: 'red' }}>
        <p>❌ {error}</p>
      </div>
    );
  }

  // Once loading is done, render the board!
  return (
    <div style={{ height: '100%' }}>
      <TaskBoard />
    </div>
  );
}

export default TasksPage;
