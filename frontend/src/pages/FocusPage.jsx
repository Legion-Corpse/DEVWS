// ============================================================
// FocusPage.jsx — Container for the Pomodoro Timer
// ============================================================
//
// LEARN: This page provides the global list of tasks to the timer
// so the user can select a specific task to record time against.
// ============================================================

import React from 'react';
import { useTaskContext } from '../context/TaskContext';
import PomodoroTimer from '../components/focus/PomodoroTimer';

function FocusPage() {
  const { tasks, loading, error } = useTaskContext();

  if (loading) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <p>⏳ Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center', color: 'red' }}>
        <p>❌ {error}</p>
      </div>
    );
  }

  return (
    <div style={{ padding: '1rem', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'flex-start' }}>
      {/* We pass the tasks array as a PROPS to the child component */}
      <PomodoroTimer tasks={tasks} />
    </div>
  );
}

export default FocusPage;
