// ============================================================
// TaskContext.jsx — Task List Context
// ============================================================
//
// LEARN: This is the second example of React Context in this app.
// Compare it with AuthContext.jsx to see the same pattern applied differently.
//
// The problem this solves (prop-drilling):
//   Without Context: TasksPage fetches tasks → passes to TaskBoard → passes to
//                    every TaskColumn → passes to every TaskCard. AND
//                    DashboardFooter had to make a SEPARATE API call for stats
//                    because it had no way to access TasksPage's tasks!
//
//   With Context:    Fetch tasks ONCE here. Any component can read tasks[]
//                    by calling useTaskContext(). No prop chains needed.
// ============================================================

import React, { createContext, useContext, useState, useEffect } from 'react';
import { apiFetch } from '../api/api';

// Create the context channel
const TaskContext = createContext(null);

// The Provider fetches tasks once and shares them with the whole app
export function TaskProvider({ children }) {
  // LEARN: useState — tasks starts as an empty array, loading starts as true
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // LEARN: useEffect — runs once when this component mounts (empty [] dependency array)
  // This is where we load tasks from the server for the first time.
  useEffect(() => {
    fetchTasks();
  }, []); // [] means "run this effect only once, when the component first renders"

  // ----------------------------------------------------------------
  // Fetch all tasks for the logged-in user
  // ----------------------------------------------------------------
  async function fetchTasks() {
    try {
      setLoading(true);
      setError(null);

      // Read the user from localStorage (saved by AuthContext on login)
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      if (!user.id) {
        setLoading(false);
        return; // Not logged in yet
      }

      // LEARN: await pauses until the server sends back the tasks
      const data = await apiFetch(`/tasks?user_id=${user.id}`);
      
      // Cleanup legacy tasks: If a task has an old or invalid category string, default it to 'upcoming'
      const validCategories = ['priority', 'upcoming', 'in_progress', 'completed'];
      const safeTasks = (data.data || []).map(t => 
        validCategories.includes(t.category) ? t : { ...t, category: 'upcoming' }
      );
      
      setTasks(safeTasks);
    } catch (err) {
      setError('Could not load tasks. Is the backend running?');
      console.error('fetchTasks error:', err);
    } finally {
      // LEARN: finally runs whether the try succeeded or failed
      setLoading(false);
    }
  }

  // ----------------------------------------------------------------
  // CRUD handlers — called by TaskModal and TaskCard
  // ----------------------------------------------------------------

  // LEARN: Spread operator {...} copies an object.
  // [...tasks, newTask] creates a new array with newTask added at the end.
  function addTask(newTask) {
    setTasks(currentTasks => [...currentTasks, newTask]);
  }

  // LEARN: Array.map() returns a new array.
  // For each task: if its id matches, return the updated version; otherwise return unchanged.
  function updateTask(updatedTask) {
    setTasks(currentTasks =>
      currentTasks.map(task =>
        parseInt(task.id) === parseInt(updatedTask.id) ? updatedTask : task
      )
    );
  }

  // LEARN: Array.filter() returns a new array with only the items that pass the test.
  // This removes the task whose id matches taskId.
  function deleteTask(taskId) {
    setTasks(currentTasks =>
      currentTasks.filter(task => parseInt(task.id) !== parseInt(taskId))
    );
  }

  // Updates just the category field of a task (used by the "Move to" dropdown)
  function moveTask(taskId, newCategory) {
    setTasks(currentTasks =>
      currentTasks.map(task =>
        parseInt(task.id) === parseInt(taskId)
          ? { ...task, category: newCategory }  // copy all fields, override category
          : task
      )
    );
  }

  // Everything consumers can access via useTaskContext()
  const value = {
    tasks,
    loading,
    error,
    fetchTasks,  // Re-fetch from server (e.g. after login)
    addTask,
    updateTask,
    deleteTask,
    moveTask,
  };

  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  );
}

// Custom hook — clean way to consume the context
// Usage in any component: const { tasks, addTask } = useTaskContext();
export function useTaskContext() {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTaskContext must be used inside a <TaskProvider>');
  }
  return context;
}
