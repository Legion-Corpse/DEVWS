// ============================================================
// TaskBoard.jsx — The 4-Column Kanban Grid
// ============================================================
//
// LEARN: This component reads tasks from Context, splits them by category,
// and passes them down (as props) to the four TaskColumn components.
//
// It also controls the visibility of the "Create/Edit Task" modal
// using local useState.
// ============================================================

import React, { useState } from 'react';
import { useTaskContext } from '../../context/TaskContext';
import TaskColumn from './TaskColumn';
import TaskModal from './TaskModal';

function TaskBoard() {
  // 1. Read the global task list from Context
  const { tasks } = useTaskContext();

  // 2. Local State for the Modal
  // modalOpen: boolean (true = show modal)
  // editingTask: object | null (if object, we are editing. if null/category, we are creating)
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  // Define our four columns and their matching colors
  const categories = [
    { id: 'priority', label: 'Priority', color: 'var(--color-cat-priority)' },
    { id: 'upcoming', label: 'Upcoming', color: 'var(--color-cat-upcoming)' },
    { id: 'in_progress', label: 'In Progress', color: 'var(--color-cat-progress)' },
    { id: 'completed', label: 'Completed', color: 'var(--color-cat-completed)' }
  ];

  // Helper function to filter the big list into a smaller list for one column
  function getTasksByCategory(categoryId) {
    // LEARN: Array.filter() keeps only items where the condition is true
    return tasks.filter(task => task.category === categoryId);
  }

  // Called when the user clicks "+ Add Task" inside a specific column
  function handleAddTask(categoryId) {
    setEditingTask({ category: categoryId }); // Pre-fill the dropdown with this category
    setModalOpen(true);
  }

  // Called when the user clicks the Edit (✏️) icon on a TaskCard
  function handleEditTask(taskObject) {
    setEditingTask(taskObject);
    setModalOpen(true);
  }

  // Called when the modal wants to close (either saved or canceled)
  function handleCloseModal() {
    setModalOpen(false);
    setEditingTask(null);
  }

  return (
    <>
      {/* The 4-column CSS grid */}
      <div className="board-grid">
        
        {/* LEARN: Array.map() transforms an array of data into an array of UI components */}
        {categories.map((cat) => (
          <TaskColumn
            key={cat.id}                    // React needs a unique key when mapping
            id={cat.id}
            label={cat.label}
            color={cat.color}
            // Passing down data as props:
            tasks={getTasksByCategory(cat.id)}
            // Passing down functions as props:
            onAddTask={() => handleAddTask(cat.id)}
            onEditTask={handleEditTask}
          />
        ))}

      </div>

      {/* Conditionally render the modal if modalOpen is true */}
      {/* LEARN: Conditional rendering using the && operator */}
      {modalOpen && (
        <TaskModal
          taskToEdit={editingTask}
          onClose={handleCloseModal}
        />
      )}
    </>
  );
}

export default TaskBoard;