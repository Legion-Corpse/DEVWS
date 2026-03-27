// ============================================================
// TaskColumn.jsx — A Single Kanban Column
// ============================================================
//
// LEARN: This component receives data (props) from TaskBoard.
// It doesn't fetch data; it just renders whatever list of tasks
// it is handed.
// ============================================================

import React from 'react';
import TaskCard from './TaskCard';

// LEARN: "Destructuring" props in the function signature.
// Instead of (props) and then writing props.label, we extract them directly.
function TaskColumn({ id, label, color, tasks, onAddTask, onEditTask }) {
  
  return (
    <div className="column">
      
      {/* 1. Column Header (Title, Count, and Colored Dot) */}
      <div className="column-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: color }} />
          <span>{label}</span>
          <span className="column-badge">{tasks.length}</span>
        </div>
      </div>

      {/* 2. Add Task Button */}
      {/* When clicked, we call the function passed from the parent! */}
      <button className="column-add-btn" onClick={onAddTask}>
        ➕ Add Task
      </button>

      {/* 3. The List of Tasks */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        
        {/* If the array is empty, show a fallback message */}
        {tasks.length === 0 && (
          <div style={{ textAlign: 'center', padding: '2rem 0', color: 'var(--color-text-muted)' }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>📋</div>
            <p style={{ fontSize: '0.875rem' }}>No tasks yet</p>
          </div>
        )}

        {/* Map over the tasks array and render a TaskCard for each one */}
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onEdit={() => onEditTask(task)} // We pass this down one more level!
          />
        ))}
      </div>

    </div>
  );
}

export default TaskColumn;