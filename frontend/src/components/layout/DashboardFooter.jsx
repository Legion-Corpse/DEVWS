// ============================================================
// DashboardFooter.jsx — Global Statistics Bar
// ============================================================
//
// LEARN: This component used to make its own, separate API call
// to the backend just to fetch stats.
//
// But now it consumes `useTaskContext()`. Since `TaskContext` 
// already fetched all tasks for the board, the footer can just
// calculate the stats mathematically from that same array!
//
// This is passing the same data to different, unrelated components.
// ============================================================

import React from 'react';
import { useTaskContext } from '../../context/TaskContext';

function DashboardFooter() {
  const { tasks } = useTaskContext();

  // 1. Calculate stats dynamically based on the tasks array
  
  const totalTasks = tasks.length;
  
  // LEARN: Array.filter() can find tasks matching a condition
  const completedTasks = tasks.filter(t => t.category === 'completed').length;
  
  const inProgressTasks = tasks.filter(t => t.category === 'in_progress').length;
  
  // LEARN: Array.reduce() accumulates a single value (total pomodoros)
  const totalPomodoros = tasks.reduce((sum, task) => {
    return sum + (task.completed_pomodoros || 0);
  }, 0);

  // 2. Render the footer
  return (
    <footer className="footer">
      
      <div className="footer-stat">
        <div className="footer-stat-value">{totalTasks}</div>
        <div className="footer-stat-label">Total Tasks</div>
      </div>
      
      <div className="footer-stat">
        <div className="footer-stat-value text-completed">{completedTasks}</div>
        <div className="footer-stat-label">Completed</div>
      </div>
      
      <div className="footer-stat">
        <div className="footer-stat-value text-progress">{inProgressTasks}</div>
        <div className="footer-stat-label">In Progress</div>
      </div>
      
      <div className="footer-stat">
        <div className="footer-stat-value">🍅 {totalPomodoros}</div>
        <div className="footer-stat-label">Pomodoros Done</div>
      </div>

    </footer>
  );
}

export default DashboardFooter;