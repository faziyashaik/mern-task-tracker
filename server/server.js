/**
 * Purpose: Entry point for the Express backend server.
 * 
 * Why this file?
 * This file boots up the application. It brings together all the pieces: 
 * environment variables, database connection, middleware (like CORS and JSON parsing), 
 * and routing. Keeping it clean ensures we have a clear overview of the app's architecture.
 */

import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';
import taskRoutes from './routes/taskRoutes.js';
import errorHandler from './middleware/errorHandler.js';

// Load environment variables from our .env file into process.env
// Why do this first? Because downstream modules (like db.js) might need process.env.MONGO_URI immediately.
dotenv.config();

// Connect to MongoDB
connectDB();

// Initialize the Express application
const app = express();

// --- MIDDLEWARE ---
// Why middleware? Middleware are functions that run between the incoming request and our route handlers.
// They process the request before it hits our business logic.

// 1. CORS (Cross-Origin Resource Sharing)
// Browsers block frontend apps (like our React app running on port 5173) from making API requests 
// to a different origin (like our backend on port 5000) for security reasons.
// We configure CORS to explicitly allow requests from our frontend URL.
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true, // Allow cookies/headers if needed
}));

// 2. JSON Parsing
// When the frontend sends data (like a new task) in the request body, it sends it as a JSON string.
// This middleware intercepts the request, parses the JSON string into a JavaScript object, 
// and attaches it to `req.body` so we can easily use it in our routes.
app.use(express.json());

// --- ROUTES ---
// Basic health check route to verify the server is running
app.get('/', (req, res) => {
  res.send('Task Tracker API is running...');
});

// Attach our task routes. 
// Any request starting with '/api/tasks' will be routed to taskRoutes.js
app.use('/api/tasks', taskRoutes);

// --- ERROR HANDLING ---
// This must be the LAST middleware in our application. 
// Why? Because if a route or previous middleware throws an error, it "falls through" 
// to this final error handler to be processed and sent to the client.
app.use(errorHandler);

// --- START SERVER ---
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});
