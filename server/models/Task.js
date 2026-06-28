/**
 * Purpose: Defines the Task schema and model for MongoDB.
 * 
 * Why Mongoose Schemas?
 * MongoDB is a NoSQL database, meaning it is naturally schema-less (you can put any data shape in it).
 * Mongoose ODM (Object Data Modeling) adds a strict schema layer on top of MongoDB in our Node app.
 * This is crucial because it ensures our data is predictable, types are enforced (e.g., age is a Number),
 * and required fields are present before saving to the database.
 */

import mongoose from 'mongoose';

// Define the shape of a Task document
const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Task title is required'], // Why an array? It allows us to provide a custom error message if validation fails.
      trim: true, // Trims whitespace from ends, so "  hello  " becomes "hello". Good for clean data.
      maxLength: [100, 'Title cannot exceed 100 characters'],
    },
    description: {
      type: String,
      trim: true,
      maxLength: [500, 'Description cannot exceed 500 characters'],
    },
    status: {
      type: String,
      // 'enum' restricts the value to only the strings listed in this array.
      // This prevents bad data like status: "almost-done" from entering the database.
      enum: ['pending', 'in-progress', 'completed'],
      default: 'pending', // If not provided during creation, it defaults to 'pending'.
    },
    priority: {
      type: String,
      enum: ['low', 'medium', 'high'],
      default: 'medium',
    },
    dueDate: {
      type: Date,
      // Note: We don't make this required since tasks might not have deadlines.
    },
  },
  {
    // The timestamps option automatically creates 'createdAt' and 'updatedAt' fields.
    // Why use this? It saves us from manually setting dates every time we create or update a document.
    timestamps: true,
  }
);

// Create and export the model
// Mongoose automatically looks for the plural, lowercased version of the model name.
// So model('Task', ...) will map to the 'tasks' collection in MongoDB.
const Task = mongoose.model('Task', taskSchema);

export default Task;
