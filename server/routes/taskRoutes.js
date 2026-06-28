/**
 * Purpose: Maps URL endpoints to the appropriate controller functions.
 * 
 * Why a separate routes file?
 * This keeps our code modular. We can look at this one file and instantly see 
 * every API endpoint available for 'tasks'. 
 */

import express from 'express';
import { 
  getTasks, 
  getTaskById, 
  createTask, 
  updateTask, 
  deleteTask 
} from '../controllers/taskController.js';
import { validateTask } from '../middleware/validateTask.js';

// Create a router instance
const router = express.Router();

// Route: /api/tasks
// We can chain multiple methods (GET, POST) to the same route path.
router.route('/')
  .get(getTasks) // Calling GET /api/tasks executes getTasks()
  .post(validateTask, createTask); // Calling POST /api/tasks FIRST runs validateTask, THEN createTask if valid.

// Route: /api/tasks/:id
router.route('/:id')
  .get(getTaskById)
  .put(validateTask, updateTask) // We also validate on updates to ensure bad data isn't passed in.
  .delete(deleteTask);

export default router;
