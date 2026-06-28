import React from 'react';
import { Pencil, Trash2, Calendar, AlertCircle } from 'lucide-react';
import Button from './Button';

/**
 * Purpose: Renders a single task card.
 * 
 * Design Decision: We use a card layout that looks great on both mobile (stacked) 
 * and desktop (grid). We use specific colors to indicate status and priority.
 */
const TaskItem = ({ task, onEdit, onDelete, onStatusChange }) => {
  // Helper to format the date nicely
  const formatDate = (dateString) => {
    if (!dateString) return 'No due date';
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  // Maps status to specific Tailwind color classes for badges
  const statusColors = {
    'pending': 'bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-900/30 dark:text-amber-500 dark:border-amber-900/50',
    'in-progress': 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/30 dark:text-blue-500 dark:border-blue-900/50',
    'completed': 'bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-500 dark:border-emerald-900/50'
  };

  // Maps priority to specific icons/colors
  const priorityColors = {
    'low': 'text-gray-500 dark:text-gray-400',
    'medium': 'text-orange-500 dark:text-orange-400',
    'high': 'text-red-600 dark:text-red-400 font-bold'
  };

  // Function to toggle status between pending/completed quickly
  const handleQuickStatusToggle = () => {
    const newStatus = task.status === 'completed' ? 'pending' : 'completed';
    // We must send the entire task (including the title) because our backend validation requires a title!
    onStatusChange(task._id, { ...task, status: newStatus });
  };

  return (
    <div className={`glass-panel p-5 rounded-xl transition-all duration-200 hover:border-gray-300 dark:hover:border-white/20 ${
      task.status === 'completed' ? 'border-emerald-200 dark:border-emerald-900/50 opacity-70' : 'border-gray-200 dark:border-dark-border'
    }`}>
      
      <div className="flex justify-between items-start mb-3">
        {/* Title and Quick Toggle Checkbox */}
        <div className="flex items-start space-x-3">
          <input 
            type="checkbox" 
            checked={task.status === 'completed'}
            onChange={handleQuickStatusToggle}
            className="mt-1 h-5 w-5 rounded border-gray-300 dark:border-white/20 bg-white dark:bg-dark-bg text-brand-500 focus:ring-brand-500 cursor-pointer transition-colors"
          />
          <div>
            <h3 className={`text-lg font-semibold transition-colors ${
              task.status === 'completed' ? 'text-gray-400 dark:text-gray-500 line-through' : 'text-gray-900 dark:text-white'
            }`}>
              {task.title}
            </h3>
            
            <div className="flex flex-wrap items-center gap-2 mt-1.5">
              <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full border ${statusColors[task.status]}`}>
                {task.status.replace('-', ' ')}
              </span>
              <span className={`text-[10px] font-medium flex items-center ${priorityColors[task.priority]}`}>
                <AlertCircle size={12} className="mr-1" />
                {task.priority}
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-2">
          <button 
            onClick={() => onEdit(task)}
            className="p-1.5 text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-brand-50 dark:hover:bg-brand-500/10 rounded-md transition-colors"
            title="Edit task"
          >
            <Pencil size={18} />
          </button>
          <button 
            onClick={() => onDelete(task._id)}
            className="p-1.5 text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-md transition-colors"
            title="Delete task"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>

      {/* Description */}
      {task.description && (
        <p className={`text-sm mt-3 mb-4 ${
          task.status === 'completed' ? 'text-gray-400 dark:text-gray-500' : 'text-gray-600 dark:text-gray-300'
        }`}>
          {task.description}
        </p>
      )}

      {/* Footer info (Date, Timestamps) */}
      <div className="flex items-center text-xs text-gray-500 mt-4 pt-4 border-t border-gray-100 dark:border-dark-border">
        <Calendar size={14} className="mr-1" />
        <span className={task.dueDate && new Date(task.dueDate) < new Date() && task.status !== 'completed' ? 'text-red-500 font-semibold' : ''}>
          Due: {formatDate(task.dueDate)}
        </span>
      </div>

    </div>
  );
};

export default TaskItem;
