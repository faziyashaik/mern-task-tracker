# MERN Task Tracker

A production-ready, fully responsive Task Tracker Web Application built with the MERN stack (MongoDB, Express, React, Node.js). 

This project was built with a focus on clean architecture, reusable components, and comprehensive error handling. It serves as an excellent learning resource for full-stack development best practices.

## Features

- **Full CRUD Operations**: Create, Read, Update, and Delete tasks.
- **Advanced Filtering & Sorting**: Filter tasks by status and sort them by due date or priority.
- **Modern UI**: Designed with Tailwind CSS for a premium, responsive (mobile-first) aesthetic.
- **Optimistic UI Updates**: The UI responds instantly to actions without waiting for a full page reload.
- **Robust Validation**: Client-side validation for instant feedback + Server-side validation (`express-validator`) for security.
- **Centralized Error Handling**: Clean, consistent API responses.
- **Toast Notifications**: Interactive feedback on user actions.

## Tech Stack

- **Frontend**: React.js (Vite), Tailwind CSS, Axios, React Toastify, Lucide React (Icons).
- **Backend**: Node.js, Express.js, Mongoose ODM.
- **Database**: MongoDB (Atlas).

## Folder Structure

```
task-tracker/
├── client/                     # React frontend (Vite)
│   ├── src/
│   │   ├── components/         # Reusable UI components (Button, Input, TaskItem, etc.)
│   │   ├── pages/              # Main view containers (Home.jsx)
│   │   ├── services/           # Axios API configuration
│   │   ├── hooks/              # Custom React hooks (useTasks)
│   │   └── index.css           # Tailwind configuration
├── server/                     # Node.js backend
│   ├── config/                 # Database connection logic
│   ├── models/                 # Mongoose schemas (Task.js)
│   ├── controllers/            # Business logic (taskController.js)
│   ├── routes/                 # API endpoint mappings
│   ├── middleware/             # Validation and centralized error handlers
│   └── server.js               # Entry point
```

## How to Run Locally

### Prerequisites
- Node.js installed
- MongoDB installed locally OR a MongoDB Atlas cluster URI.

### 1. Setup the Backend
1. Open a terminal and navigate to the backend directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to a new file named `.env` and fill in your details:
   ```
   PORT=5000
   NODE_ENV=development
   MONGO_URI=mongodb://127.0.0.1:27017/task-tracker # Or your Atlas URI
   CLIENT_URL=http://localhost:5173
   ```
4. Start the server:
   ```bash
   npm run dev
   ```

### 2. Setup the Frontend
1. Open a **new** terminal and navigate to the frontend directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Ensure you have a `.env` file in the `client` directory with the following:
   ```
   VITE_API_URL=http://localhost:5000/api
   ```
4. Start the Vite development server:
   ```bash
   npm run dev
   ```
5. Open your browser to `http://localhost:5173`.

## API Documentation

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/api/tasks` | Get all tasks. Supports optional query params `?status=` and `?sortBy=dueDate\|priority` |
| GET | `/api/tasks/:id` | Get a single task by its ID. |
| POST | `/api/tasks` | Create a task (validates required fields). |
| PUT | `/api/tasks/:id` | Update an existing task. |
| DELETE | `/api/tasks/:id` | Delete a task. |

## Architecture Decisions (Learning Notes)

- **Custom Hooks (`useTasks.js`)**: By extracting data fetching logic out of our React components, we keep the UI components "dumb". They only care about *how* to render data, while the hook handles *where* the data comes from and its loading/error states.
- **Centralized Error Handling (`errorHandler.js`)**: Instead of writing `res.status(500).json(...)` in every single controller `catch` block, all errors are passed to a single middleware function using `next(error)`. This keeps controllers clean and ensures every error response looks exactly the same to the frontend.
- **Server-Side Validation**: We validate on the frontend for UX (immediate feedback), but we *must* validate on the backend for security. A malicious user could bypass the React app and send a bad POST request directly to the API. `express-validator` stops this before it hits the database.
- **Optimistic UI**: When a task is created or edited, we update the React state array immediately after a successful API response, rather than doing a full `fetchTasks()` again. This saves bandwidth and makes the app feel extremely fast.

## Deployment Notes

### Backend (Render/Railway)
1. Push the repository to GitHub.
2. Connect your repository to your hosting provider. Set the Root Directory to `server`.
3. Add the following Environment Variables in your host's dashboard:
   - `MONGO_URI`: Your MongoDB Atlas connection string.
   - `CLIENT_URL`: The deployed URL of your frontend (e.g., `https://my-task-tracker.vercel.app`).
4. Ensure MongoDB Atlas Network Access is set to `0.0.0.0/0` (Allow access from anywhere).

### Frontend (Vercel/Netlify)
1. Connect your repository to Vercel/Netlify. Set the Root Directory to `client`.
2. Add the following Environment Variable in your host's dashboard:
   - `VITE_API_URL`: The deployed URL of your backend (e.g., `https://task-tracker-api.onrender.com/api`).
3. Deploy!

---
Live Link: [Insert Live Link Here]
