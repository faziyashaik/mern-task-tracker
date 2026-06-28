/**
 * Purpose: This file handles the connection to the MongoDB database.
 * 
 * Why separate it? 
 * We keep the database connection logic in its own file (separation of concerns) 
 * so our main server.js file doesn't get cluttered. If we need to change how we connect 
 * to the DB later, we only change it here.
 */

import mongoose from 'mongoose';

// We use an async function because connecting to a database happens over a network
// and takes an unpredictable amount of time. The 'await' keyword pauses execution 
// of this function until the connection succeeds or fails.
const connectDB = async () => {
  try {
    // Attempt to connect to MongoDB using the connection string from environment variables.
    // Why environment variables? We never hardcode secrets (like passwords or DB URIs) 
    // in our source code because code is often pushed to public repositories.
    const conn = await mongoose.connect(process.env.MONGO_URI);
    
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error.message}`);
    
    // If the database connection fails, our application can't function properly.
    // process.exit(1) tells Node.js to exit the process with a 'failure' code.
    process.exit(1);
  }
};

export default connectDB;
