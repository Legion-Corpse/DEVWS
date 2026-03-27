// ============================================================
// TaskCard.jsx — Individual Task Display
// ============================================================
//
// LEARN: This component displays a single task.
// It demonstrates "Local State vs Shared State":
// - The task data is shared (comes from Context via props).
// - The "Delete Confirmation" toggle is local state (useState).
//   Only THIS card needs to know if it's currently showing the
//   "Are you sure?" delete prompt.
// ============================================================

import React, { useState } from 'react';
import { useTaskContext } from '../../context/TaskContext';
import { apiFetch } from '../../api/api';
import Toast from '../Toast';

function TaskCard({ task, onEdit }) {
  // 1. Get the Context functions we need (delete and move)
  const { deleteTask, moveTask } = useTaskContext();

  // 2. Local State
  // Controls whether we show the delete confirmation buttons
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  // 3. Computed styling based on the task category
  let cardClass = 'task-card';
  if (task.category === 'priority') cardClass += ' card-priority';
  else if (task.category === 'upcoming') cardClass += ' card-upcoming';
  else if (task.category === 'in_progress') cardClass += ' card-progress';
  else if (task.category === 'completed') cardClass += ' card-completed';

  // Format the date string if it exists
  const formattedDate = task.due_date ? new Date(task.due_date).toLocaleDateString() : '';

  // ----------------------------------------------------------------
  // Handlers for interacting with the backend API
  // ----------------------------------------------------------------

  // Called when the "Move to" dropdown changes
  async function handleMove(event) {
    const newCategory = event.target.value;
    if (newCategory === task.category) return;

    try {
      // 1. Call API to update database
      await apiFetch(`/tasks/${task.id}`, {
        method: 'PUT',
        body: JSON.stringify({ category: newCategory })
      });
      // 2. Update Global Context so the UI moves the card instantly
      moveTask(task.id, newCategory);
    } catch (error) {
      setToastMsg('Failed to move task');
    }
  }

  // Called when they confirm "Yes" to delete
  async function handleConfirmDelete() {
    setLoading(true);
    try {
      await apiFetch(`/tasks/${task.id}`, { method: 'DELETE' });
      // Update Global Context so card disappears
      deleteTask(task.id);
    } catch (error) {
      setToastMsg('Failed to delete task');
      setLoading(false);
      setShowDeleteConfirm(false);
    }
  }

  return (
    <div className={cardClass}>
      <Toast message={toastMsg} type="error" onDismiss={() => setToastMsg('')} />

      {/* Main Content */}
      <h4 className="task-title">{task.title}</h4>
      
      {task.description && (
        <p className="task-desc">{task.description}</p>
      )}

      {/* Metadata Row (Priority, Date, Pomodoros) */}
      <div className="task-meta">
        {task.priority_level && task.priority_level !== 'medium' && (
          <span style={{ 
            color: task.priority_level === 'high' ? 'var(--color-danger)' : 'green',
            fontWeight: 'bold',
            textTransform: 'uppercase'
          }}>
            {task.priority_level === 'high' ? '🔥 HIGH' : 'LOW'}
          </span>
        )}
        
        {formattedDate && <span>📅 {formattedDate}</span>}
        
        {task.estimated_pomodoros > 0 && (
          <span>🍅 {task.completed_pomodoros || 0}/{task.estimated_pomodoros}</span>
        )}
      </div>

      {/* Actions Row */}
      <div className="task-actions">
        
        {/* LEARN: Conditional Rendering. We either show the normal buttons, 
            OR we show the delete confirmation buttons. */}
        
        {!showDeleteConfirm ? (
          
          // NORMAL VIEW: Select Dropdown, Edit btn, Delete btn
          <>
            <select 
              value={task.category} 
              onChange={handleMove} 
              className="task-select"
              aria-label="Move task category"
            >
              <option value="priority">Move: Priority</option>
              <option value="upcoming">Move: Upcoming</option>
              <option value="in_progress">Move: In Progress</option>
              <option value="completed">Move: Completed</option>
            </select>
            
            <div style={{ display: 'flex', gap: '0.25rem' }}>
              <button 
                className="btn-icon-only" 
                onClick={onEdit}
                title="Edit Task"
              >
                ✏️
              </button>
              <button 
                className="btn-icon-only danger" 
                onClick={() => setShowDeleteConfirm(true)}
                title="Delete Task"
              >
                🗑️
              </button>
            </div>
          </>

        ) : (
          
          // CONFIRMATION VIEW: "Are you sure?" + Yes/No btns
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--color-danger)' }}>
              Delete task?
            </span>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button 
                className="btn btn-outline" 
                style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}
                onClick={() => setShowDeleteConfirm(false)}
                disabled={loading}
              >
                Cancel
              </button>
              <button 
                className="btn btn-danger" 
                style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}
                onClick={handleConfirmDelete}
                disabled={loading}
              >
                {loading ? '...' : 'Yes, Delete'}
              </button>
            </div>
          </div>
          
        )}

      </div>
    </div>
  );
}

export default TaskCard;