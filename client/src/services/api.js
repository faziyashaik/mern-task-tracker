/**
 * Purpose: Configures and exports an Axios instance for making HTTP requests.
 * 
 * Why use an Axios instance?
 * If we just used standard fetch() or axios.get(), we would have to type 
 * the full URL (http://localhost:5000/api/tasks) in every component. 
 * By creating an instance, we set the baseURL once. When deployed, we just 
 * change the environment variable and all API calls automatically update!
 */

import axios from 'axios';

// Vite exposes environment variables via import.meta.env, unlike Node.js which uses process.env.
// We provide a fallback URL just in case the env var isn't set.
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;
