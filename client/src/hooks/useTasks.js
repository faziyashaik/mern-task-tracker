/**
 * Purpose: Custom React Hook for managing Task state and API calls.
 * 
 * Why a custom hook?
 * If we put all the fetch, create, update, and delete logic directly inside our components,
 * our components would become massive and hard to read. They would handle both UI logic 
 * and Data fetching logic. By extracting this into a hook:
 * 1. Components stay "dumb" and focused only on rendering UI.
 * 2. We can easily reuse this logic in different components if needed.
 * 3. We centralize state management (like 'loading' and 'error' states) for tasks.
 */

import { useState, useCallback } from 'react';
import api from '../services/api';
import { toast } from 'react-toastify';

export const useTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // useCallback memoizes this function so it doesn't get recreated on every render.
  // This is important if we pass fetchTasks down to child components as a prop or in useEffect dependencies.
  const fetchTasks = useCallback(async (filters = {}) => {
    setLoading(true);
    setError(null);
    try {
      // Build query string from filters object (e.g., { status: 'pending', sortBy: 'dueDate' })
      const queryParams = new URLSearchParams();
      if (filters.status && filters.status !== 'all') {
        queryParams.append('status', filters.status);
      }
      if (filters.sortBy) {
        queryParams.append('sortBy', filters.sortBy);
      }

      const response = await api.get(`/tasks?${queryParams.toString()}`);
      setTasks(response.data);
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to fetch tasks';
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }, []);

  const createTask = async (taskData) => {
    try {
      const response = await api.post('/tasks', taskData);
      
      // Optimistic UI Update: 
      // Instead of re-fetching ALL tasks from the server after creating one, 
      // we simply append the new task to our local state. This makes the UI feel instantly responsive!
      setTasks((prev) => [response.data, ...prev]);
      toast.success('Task created successfully!');
      return response.data;
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to create task';
      toast.error(message);
      throw err;
    }
  };

  const updateTask = async (id, taskData) => {
    try {
      const response = await api.put(`/tasks/${id}`, taskData);
      
      // Update the specific task in our local state array
      setTasks((prev) => 
        prev.map((task) => (task._id === id ? response.data : task))
      );
      toast.success('Task updated successfully!');
      return response.data;
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to update task';
      toast.error(message);
      throw err;
    }
  };

  const deleteTask = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      
      // Remove the task from local state
      setTasks((prev) => prev.filter((task) => task._id !== id));
      toast.success('Task deleted successfully!');
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to delete task';
      toast.error(message);
      throw err;
    }
  };

  return {
    tasks,
    loading,
    error,
    fetchTasks,
    createTask,
    updateTask,
    deleteTask,
  };
};
