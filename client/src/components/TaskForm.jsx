import React, { useState, useEffect } from 'react';
import Input from './Input';
import Select from './Select';
import Button from './Button';
import { X } from 'lucide-react';

/**
 * Purpose: Form for creating and editing tasks.
 * 
 * Why combine Create and Edit into one component?
 * Both actions require the exact same inputs and validation. 
 * By passing an 'initialData' prop, we can populate the form for editing.
 * If 'initialData' is null, we know it's a creation form.
 */
const TaskForm = ({ onSubmit, initialData = null, onCancel }) => {
  // We use a single state object for the form instead of 5 separate useState calls.
  // This makes handling changes much cleaner.
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'pending',
    priority: 'medium',
    dueDate: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // If initialData changes (e.g., user clicks "Edit" on a task), populate the form
  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || '',
        description: initialData.description || '',
        status: initialData.status || 'pending',
        priority: initialData.priority || 'medium',
        // Format date for the HTML date input (YYYY-MM-DD)
        dueDate: initialData.dueDate ? new Date(initialData.dueDate).toISOString().split('T')[0] : '',
      });
    }
  }, [initialData]);

  // Generic handler for all inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  // Frontend Validation
  const validate = () => {
    const newErrors = {};
    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    } else if (formData.title.length > 100) {
      newErrors.title = 'Title cannot exceed 100 characters';
    }
    
    if (formData.description.length > 500) {
      newErrors.description = 'Description cannot exceed 500 characters';
    }

    setErrors(newErrors);
    // If Object.keys is 0, the form is valid (returns true)
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevents the browser from reloading the page
    
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      // Call the parent's onSubmit function (which will trigger the API call via useTasks hook)
      await onSubmit(formData);
      
      // If successful and it's a create form, clear it
      if (!initialData) {
        setFormData({
          title: '',
          description: '',
          status: 'pending',
          priority: 'medium',
          dueDate: '',
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="glass-panel p-6 rounded-xl mb-6 relative">
      
      {/* Title & Cancel button */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">
          {initialData ? 'Edit Task' : 'Create New Task'}
        </h2>
        {initialData && (
          <button 
            onClick={onCancel}
            className="text-gray-500 hover:text-brand-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-brand-400 transition-colors p-1 rounded-full dark:hover:bg-white/5"
            aria-label="Cancel editing"
          >
            <X size={20} />
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Title Input */}
        <Input
          label="Task Title *"
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          error={errors.title}
          placeholder="What needs to be done?"
        />

        {/* Description Textarea */}
        <div className="flex flex-col w-full relative z-10">
          <label htmlFor="description" className="mb-1 text-sm font-medium text-gray-700 dark:text-gray-300">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            rows="3"
            value={formData.description}
            onChange={handleChange}
            placeholder="Add details..."
            className={`px-3 py-2 rounded-lg text-sm focus:outline-none transition-colors ${
              errors.description 
                ? 'border border-red-500 bg-red-900/20 text-white placeholder-red-300/50' 
                : 'input-glass'
            }`}
          />
          {errors.description && (
            <span className="mt-1 text-xs text-red-400">{errors.description}</span>
          )}
        </div>

        {/* Status, Priority, Due Date Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Select
            label="Status"
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
            options={[
              { label: 'Pending', value: 'pending' },
              { label: 'In Progress', value: 'in-progress' },
              { label: 'Completed', value: 'completed' },
            ]}
          />
          
          <Select
            label="Priority"
            id="priority"
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            options={[
              { label: 'Low', value: 'low' },
              { label: 'Medium', value: 'medium' },
              { label: 'High', value: 'high' },
            ]}
          />
          
          <div className="flex flex-col relative">
            <Input
              label="Due Date"
              id="dueDate"
              name="dueDate"
              type="date"
              value={formData.dueDate}
              onChange={handleChange}
            />
            {formData.dueDate && (
              <span className="text-[11px] text-gray-500 dark:text-gray-400 absolute -bottom-5 left-1">
                {new Date(formData.dueDate).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric' })}
              </span>
            )}
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-end pt-4">
          {initialData && (
            <Button 
              type="button" 
              variant="secondary" 
              onClick={onCancel}
              className="mr-3"
            >
              Cancel
            </Button>
          )}
          <Button 
            type="submit" 
            disabled={isSubmitting}
            className="w-full md:w-auto"
          >
            {isSubmitting ? 'Saving...' : (initialData ? 'Update Task' : 'Add Task')}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default TaskForm;
