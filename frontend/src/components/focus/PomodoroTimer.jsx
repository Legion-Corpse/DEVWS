// ============================================================
// PomodoroTimer.jsx — Focus Session Timer
// ============================================================
//
// LEARN: This component uses the browser's setInterval() within a React
// useEffect hook to create a countdown timer.
//
// It also has lots of local state (timeLeft, isActive, sessionType)
// to manage what type of session the user is currently running.
// ============================================================

import React, { useState, useEffect } from 'react';
import { apiFetch } from '../../api/api';
import { useAuth } from '../../context/AuthContext';
import { useTaskContext } from '../../context/TaskContext';
import Toast from '../Toast';

function PomodoroTimer({ tasks }) {
  const { user } = useAuth();
  const { updateTask } = useTaskContext();

  // Settings
  const defaultDurations = {
    work: 25 * 60,         // 25 minutes
    short_break: 5 * 60,   // 5 minutes
    long_break: 15 * 60    // 15 minutes
  };

  // Local State
  const [timeLeft, setTimeLeft] = useState(defaultDurations.work);
  const [isActive, setIsActive] = useState(false);
  const [sessionType, setSessionType] = useState('work'); // 'work', 'short_break', 'long_break'
  const [sessionsCompleted, setSessionsCompleted] = useState(0);
  const [selectedTask, setSelectedTask] = useState('');
  
  // To track exactly when a session stated
  const [sessionStartTime, setSessionStartTime] = useState(null);
  
  // Toast notifications
  const [toastMsg, setToastMsg] = useState('');

  // ----------------------------------------------------------------
  // The Timer Effect
  // ----------------------------------------------------------------
  // LEARN: This effect runs whenever 'isActive' or 'timeLeft' changes.
  // It handles decreasing the time by 1 every second.
  useEffect(() => {
    let interval = null;

    if (isActive && timeLeft > 0) {
      // Set an interval to run every 1000ms (1 second)
      interval = setInterval(() => {
        setTimeLeft(time => time - 1);
      }, 1000);
    } 
    else if (isActive && timeLeft === 0) {
      // The timer hit 0!
      handleSessionComplete();
    }

    // LEARN: Cleanup Function.
    // If we stop the timer (isActive becomes false), React runs this
    // cleanup block to stop checking the interval.
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  // Handle when timer runs out
  function handleSessionComplete() {
    setIsActive(false);

    // If it was a work session, track it
    if (sessionType === 'work') {
      const newCount = sessionsCompleted + 1;
      setSessionsCompleted(newCount);
      
      recordPomodoroInDatabase();

      // Every 4 sessions, we get a long break
      if (newCount % 4 === 0) {
        setSessionType('long_break');
        setTimeLeft(defaultDurations.long_break);
        setToastMsg('🎉 4 Sessions done! Take a long break.');
      } else {
        setSessionType('short_break');
        setTimeLeft(defaultDurations.short_break);
        setToastMsg('Work session complete! Take a break.');
      }
    } else {
      // Break is over
      setSessionType('work');
      setTimeLeft(defaultDurations.work);
      setToastMsg('Break is over! Time to focus.');
    }
  }

  // 1. Tell backend session finished
  // 2. Add 'completed pomodoros' to the specific selected task
  async function recordPomodoroInDatabase() {
    try {
      // Record pomodoro history
      await apiFetch('/pomodoro', {
        method: 'POST',
        body: JSON.stringify({
          user_id: user.id,
          task_id: selectedTask || null,
          session_type: sessionType,
          duration_minutes: defaultDurations[sessionType] / 60,
          started_at: sessionStartTime,
          ended_at: new Date().toISOString(),
          completed: 1 // 1 for true
        })
      });

      // If a task was selected, update its completion count
      if (selectedTask) {
        // Find the task object from the array passed from parent
        const task = tasks.find(t => t.id === parseInt(selectedTask));
        if (task) {
          const newCompletedCount = (task.completed_pomodoros || 0) + 1;
          
          await apiFetch(`/tasks/${task.id}`, {
            method: 'PUT',
            body: JSON.stringify({ completed_pomodoros: newCompletedCount })
          });
          
          // Update global context so the rest of the app knows
          updateTask({ ...task, completed_pomodoros: newCompletedCount });
        }
      }
    } catch (err) {
      console.error('Failed to log pomodoro:', err);
    }
  }

  // Button Handlers
  function toggleTimer() {
    if (!isActive && !sessionStartTime) {
      // Timer is just starting now
      setSessionStartTime(new Date().toISOString());
    }
    setIsActive(!isActive);
  }

  function resetTimer() {
    setIsActive(false);
    setSessionStartTime(null);
    setTimeLeft(defaultDurations[sessionType]);
  }

  function switchSessionMode(type) {
    setIsActive(false);
    setSessionType(type);
    setTimeLeft(defaultDurations[type]);
    setSessionStartTime(null);
  }

  // Helper to turn 1500 seconds into "25:00"
  function formatTime(totalSeconds) {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    // padStart ensures "5" becomes "05"
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  }

  return (
    <div className="timer-container">
      <Toast message={toastMsg} onDismiss={() => setToastMsg('')} />

      {/* Progress Dots */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
        {[...Array(4)].map((_, i) => (
          <div 
            key={i}
            style={{ 
              width: '12px', 
              height: '12px', 
              borderRadius: '50%',
              backgroundColor: i < (sessionsCompleted % 4) ? 'var(--color-cat-completed)' : 'var(--color-border)'
            }}
          />
        ))}
      </div>

      {/* Mode Selectors */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '2rem' }}>
        <button 
          className={`btn ${sessionType === 'work' ? 'btn-primary' : 'btn-outline'}`}
          onClick={() => switchSessionMode('work')}
        >
          Work
        </button>
        <button 
          className={`btn ${sessionType === 'short_break' ? 'btn-primary' : 'btn-outline'}`}
          onClick={() => switchSessionMode('short_break')}
        >
          Short
        </button>
        <button 
          className={`btn ${sessionType === 'long_break' ? 'btn-primary' : 'btn-outline'}`}
          onClick={() => switchSessionMode('long_break')}
        >
          Long
        </button>
      </div>

      {/* The Clock */}
      <div className="timer-display">
        {formatTime(timeLeft)}
      </div>

      {/* Task Selector Dropdown */}
      {sessionType === 'work' && (
        <div style={{ width: '100%', marginBottom: '2rem' }}>
          <label className="form-label" style={{ textAlign: 'left' }}>Working on:</label>
          <select 
            value={selectedTask}
            onChange={(e) => setSelectedTask(e.target.value)}
            className="form-input"
          >
            <option value="">(No task selected)</option>
            {tasks.map(t => (
              <option key={t.id} value={t.id}>{t.title}</option>
            ))}
          </select>
        </div>
      )}

      {/* Control Actions */}
      <div className="timer-controls">
        <button 
          className="btn btn-primary" 
          onClick={toggleTimer}
          style={{ width: '120px' }}
        >
          {isActive ? '⏸ Pause' : '▶️ Start'}
        </button>
        <button 
          className="btn btn-outline" 
          onClick={resetTimer}
        >
          🔄 Reset
        </button>
      </div>
      
    </div>
  );
}

export default PomodoroTimer;