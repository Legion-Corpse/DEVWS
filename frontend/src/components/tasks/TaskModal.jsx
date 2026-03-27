// ============================================================
// TaskModal.jsx — Create/Edit Task Form Popup
// ============================================================
//
// LEARN: This file handles both Creating and Editing tasks using the
// EXACT SAME form!
//
// It uses useEffect to pre-fill the form if we passed in an existing task.
// If not, the form starts blank.
// ============================================================

import React, { useState, useEffect } from 'react';
import { useTaskContext } from '../../context/TaskContext';
import { useAuth } from '../../context/AuthContext';
import { apiFetch } from '../../api/api';
import Toast from '../Toast';

function TaskModal({ taskToEdit, onClose }) {
  // Global contexts
  const { addTask, updateTask } = useTaskContext();
  const { user } = useAuth();

  // Local state for the toast notification and loading spinner
  const [toastMsg, setToastMsg] = useState('');
  const [toastType, setToastType] = useState('error');
  const [loading, setLoading] = useState(false);

  // LEARN: This state holds ALL the inputs for our form in one object
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'pending',
    priority_level: 'medium',
    category: 'priority',
    estimated_pomodoros: 1,
    due_date: ''
  });

  // ----------------------------------------------------------------
  // The "Pre-fill" Effect
  // ----------------------------------------------------------------
  // LEARN: This useEffect runs once when the modal opens.
  // If taskToEdit is a real task (it has an id), we update formData
  // so the user sees the existing values in the input boxes.
  useEffect(() => {
    if (taskToEdit && taskToEdit.id) {
      // We are EDITING an existing task
      setFormData({
        title: taskToEdit.title || '',
        description: taskToEdit.description || '',
        status: taskToEdit.status || 'pending',
        priority_level: taskToEdit.priority_level || 'medium',
        category: taskToEdit.category || 'priority',
        estimated_pomodoros: taskToEdit.estimated_pomodoros || 1,
        // The HTML date input needs the YYYY-MM-DD format
        due_date: taskToEdit.due_date ? new Date(taskToEdit.due_date).toISOString().split('T')[0] : ''
      });
    } else if (taskToEdit && taskToEdit.category) {
      // We are CREATING a new task, but the user clicked "+ Add" 
      // specific column. Pre-fill just the category.
      setFormData(prev => ({ ...prev, category: taskToEdit.category }));
    }
  }, [taskToEdit]);

  // Handle typing in inputs or changing dropdowns
  function handleChange(e) {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }

  // Handle form submission
  async function handleSubmit(e) {
    e.preventDefault();

    if (!formData.title.trim()) {
      setToastMsg('Task title is required');
      setToastType('error');
      return;
    }

    setLoading(true);

    try {
      // Determine if we are editing (PUT) or creating (POST)
      const isEditing = taskToEdit && taskToEdit.id;
      
      const endpoint = isEditing ? `/tasks/${taskToEdit.id}` : '/tasks';
      const method = isEditing ? 'PUT' : 'POST';

      // Attach the user_id if we are creating a new task
      const bodyData = { 
        ...formData, 
        user_id: user.id 
      };

      const response = await apiFetch(endpoint, {
        method: method,
        body: JSON.stringify(bodyData)
      });

      if (response.status === 'success') {
        const savedTask = response.data;
        
        // Update the global TaskContext immediately
        if (isEditing) {
          updateTask(savedTask);
          setToastMsg('Task updated!');
        } else {
          addTask(savedTask);
          setToastMsg('Task created!');
        }
        
        setToastType('success');
        
        // Wait a tiny bit before closing so user sees success toast
        setTimeout(() => {
          onClose();
        }, 800);
        
      } else {
        setToastMsg(response.message || 'Operation failed');
        setToastType('error');
      }
    } catch (error) {
      setToastMsg('Error saving task');
      setToastType('error');
    } finally {
      setLoading(false);
    }
  }

  // Define if this is Edit Mode for UI titles
  const isEditing = taskToEdit && taskToEdit.id;

  return (
    <div className="modal-overlay" onClick={onClose}>
      {/* 
        LEARN: onClick={e.stopPropagation()} prevents a click *inside* the 
        modal from bubbling up to the overlay and closing the modal.
      */}
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        
        <Toast message={toastMsg} type={toastType} onDismiss={() => setToastMsg('')} />

        <div className="modal-header">
          <h2>{isEditing ? '✏️ Edit Task' : '✨ Create New Task'}</h2>
          
          <button className="btn-icon-only" onClick={onClose} aria-label="Close">
            ❌
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          
          <div className="form-group">
            <label className="form-label">Task Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="form-input"
              placeholder="What needs to be done?"
              autoFocus
            />
          </div>

          <div className="form-group">
            <label className="form-label">Description (Optional)</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="form-input"
              placeholder="Add details..."
              rows="3"
            />
          </div>

          <div className="form-row">
             <div className="form-group" style={{ flex: 1 }}>
              <label className="form-label">Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="form-input"
              >
                <option value="priority">Priority</option>
                <option value="upcoming">Upcoming</option>
                <option value="in_progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>

            <div className="form-group" style={{ flex: 1 }}>
              <label className="form-label">Priority Level</label>
              <select
                name="priority_level"
                value={formData.priority_level}
                onChange={handleChange}
                className="form-input"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group" style={{ flex: 1 }}>
               <label className="form-label">Due Date</label>
               <input
                 type="date"
                 name="due_date"
                 value={formData.due_date}
                 onChange={handleChange}
                 className="form-input"
               />
            </div>

            <div className="form-group" style={{ flex: 1 }}>
               <label className="form-label">Estimated Pomodoros</label>
               <input
                 type="number"
                 name="estimated_pomodoros"
                 min="1"
                 max="10"
                 value={formData.estimated_pomodoros}
                 onChange={handleChange}
                 className="form-input"
               />
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
            <button 
              type="button" 
              className="btn btn-outline" 
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? '⏳ Saving...' : (isEditing ? 'Save Changes' : 'Create Task')}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default TaskModal;