import React from 'react';
import TaskItem from './TaskItem';

/**
 * Purpose: Renders the grid/list of TaskItem components.
 * 
 * Why a separate list component?
 * It keeps our Home.jsx page clean. This component's only job is to iterate 
 * over the tasks array and render them, handling empty states appropriately.
 */
const TaskList = ({ tasks, loading, onEdit, onDelete, onStatusChange }) => {
  
  // 1. Handle Loading State
  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-400"></div>
      </div>
    );
  }

  // 2. Handle Empty State
  if (!tasks || tasks.length === 0) {
    return (
      <div className="glass-panel border-dashed border-gray-300 dark:border-white/20 p-12 text-center rounded-2xl">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-1">No tasks found</h3>
        <p className="text-gray-500 dark:text-gray-400">
          Get started by creating a new task above, or adjust your filters.
        </p>
      </div>
    );
  }

  // 3. Render Grid of Tasks
  // We use CSS Grid (grid-cols-1 md:grid-cols-2 lg:grid-cols-3) for a responsive layout.
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {tasks.map((task) => (
        <TaskItem
          key={task._id}
          task={task}
          onEdit={onEdit}
          onDelete={onDelete}
          onStatusChange={onStatusChange}
        />
      ))}
    </div>
  );
};

export default TaskList;
