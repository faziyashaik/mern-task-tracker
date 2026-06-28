import React, { useState, useEffect } from 'react';
import { useTasks } from '../hooks/useTasks';
import Navbar from '../components/Navbar';
import TaskForm from '../components/TaskForm';
import FilterBar from '../components/FilterBar';
import TaskList from '../components/TaskList';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

/**
 * Purpose: The main page of our application.
 * 
 * Why bring everything together here?
 * This is our "Smart Component" or "Container". It holds the state for filters,
 * manages the currently edited task, and coordinates the flow of data between
 * the custom hook (useTasks) and the "Dumb" UI components (TaskList, TaskForm).
 */
const Home = () => {
  // Extract all the tools we need from our custom hook
  const { 
    tasks, 
    loading, 
    fetchTasks, 
    createTask, 
    updateTask, 
    deleteTask 
  } = useTasks();

  // State for filtering and sorting
  const [filters, setFilters] = useState({
    status: 'all',
    sortBy: '',
  });

  // State to track which task is currently being edited
  const [editingTask, setEditingTask] = useState(null);

  // useEffect runs when the component mounts AND whenever 'filters' changes.
  // This means if a user selects a new filter, it automatically triggers a re-fetch!
  useEffect(() => {
    fetchTasks(filters);
  }, [filters, fetchTasks]);

  // Handlers for the TaskForm
  const handleFormSubmit = async (taskData) => {
    if (editingTask) {
      await updateTask(editingTask._id, taskData);
      setEditingTask(null); // Close edit mode on success
    } else {
      await createTask(taskData);
    }
  };

  const handleEditClick = (task) => {
    setEditingTask(task);
    // Scroll smoothly to top where the form is
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingTask(null);
  };

  // Quick action handler for the checkbox on the TaskItem
  const handleStatusChange = async (id, updatedFields) => {
    await updateTask(id, updatedFields);
  };

  return (
    <div className="min-h-screen flex flex-col animate-fade-in relative z-10">
      <Navbar />
      
      {/* Main Content Area */}
      <main className="flex-grow max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-slide-up">
        
        {/* Task Creation / Editing Form */}
        <TaskForm 
          onSubmit={handleFormSubmit} 
          initialData={editingTask} 
          onCancel={handleCancelEdit}
        />
        
        {/* Filter and Sort Controls */}
        <FilterBar 
          filters={filters} 
          onFilterChange={setFilters} 
        />
        
        {/* Task Grid */}
        <TaskList 
          tasks={tasks}
          loading={loading}
          onEdit={handleEditClick}
          onDelete={deleteTask}
          onStatusChange={handleStatusChange}
        />
        
      </main>

      {/* Global Toast Container for notifications */}
      <ToastContainer position="bottom-right" autoClose={3000} />
    </div>
  );
};

export default Home;
