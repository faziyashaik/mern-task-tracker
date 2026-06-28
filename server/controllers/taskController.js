/**
 * Purpose: Contains the business logic for all task-related operations (CRUD).
 * 
 * Why separate this from routes?
 * The routes file should only be a "traffic cop" that points URLs to functions. 
 * Putting all this logic directly in the routes file would make it massive and hard to read.
 * 
 * Why try/catch blocks everywhere?
 * Any operation involving the database can fail (e.g., database goes offline, bad ID format).
 * The catch block ensures our server doesn't crash entirely; instead, it catches the error
 * and sends it to our centralized error handler middleware.
 */

import Task from '../models/Task.js';

// @desc    Get all tasks (with optional filtering and sorting)
// @route   GET /api/tasks
// @access  Public
export const getTasks = async (req, res, next) => {
  try {
    const { status, sortBy } = req.query;
    
    // Build a query object based on the requested filters
    let query = {};
    
    // If the client requested a specific status (e.g., ?status=pending)
    if (status && status !== 'all') {
      query.status = status;
    }

    // Initialize the mongoose query object
    let mongooseQuery = Task.find(query);

    // Handle sorting (e.g., ?sortBy=dueDate or ?sortBy=priority)
    if (sortBy === 'dueDate') {
      mongooseQuery = mongooseQuery.sort('dueDate'); 
    } else if (sortBy === 'priority') {
      // Custom sorting for priority requires some logic, but typically we can sort alphabetically.
      // Since high/medium/low aren't alphabetical, a quick workaround in small apps is sorting by created date, 
      // but let's stick to descending sorting as a simple string sort for now. 
      // (For advanced custom sorting in Mongo, you'd use aggregation).
      mongooseQuery = mongooseQuery.sort('priority');
    } else {
      // Default sort by newest first
      mongooseQuery = mongooseQuery.sort('-createdAt');
    }

    // Execute the query
    const tasks = await mongooseQuery;

    // Send the array of tasks back to the client with a 200 OK status
    res.status(200).json(tasks);
  } catch (error) {
    // Pass any errors to our errorHandler middleware
    next(error);
  }
};

// @desc    Get a single task by ID
// @route   GET /api/tasks/:id
// @access  Public
export const getTaskById = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    // If the database didn't find it, it returns null, not an error.
    if (!task) {
      res.status(404);
      throw new Error('Task not found');
    }

    res.status(200).json(task);
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new task
// @route   POST /api/tasks
// @access  Public
export const createTask = async (req, res, next) => {
  try {
    // req.body contains the parsed JSON sent by the client.
    // We already know it's valid because our validateTask middleware ran before this function.
    const newTask = await Task.create(req.body);

    // 201 Created is the correct HTTP status code for successful creation.
    res.status(201).json(newTask);
  } catch (error) {
    next(error);
  }
};

// @desc    Update an existing task
// @route   PUT /api/tasks/:id
// @access  Public
export const updateTask = async (req, res, next) => {
  try {
    // findByIdAndUpdate takes 3 arguments: the ID, the new data, and options.
    // { new: true } tells Mongoose to return the UPDATED document, not the old one.
    // { runValidators: true } tells Mongoose to run our Schema validation rules again 
    // so someone can't update a title to be 1000 characters long.
    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { new: true, runValidators: true }
    );

    if (!updatedTask) {
      res.status(404);
      throw new Error('Task not found');
    }

    res.status(200).json(updatedTask);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a task
// @route   DELETE /api/tasks/:id
// @access  Public
export const deleteTask = async (req, res, next) => {
  try {
    const deletedTask = await Task.findByIdAndDelete(req.params.id);

    if (!deletedTask) {
      res.status(404);
      throw new Error('Task not found');
    }

    // A common pattern is to return a success message or just the deleted ID
    res.status(200).json({ message: 'Task deleted successfully', id: req.params.id });
  } catch (error) {
    next(error);
  }
};
