import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css' // Import Tailwind CSS

// React 18 syntax to create a root and render the app
createRoot(document.getElementById('root')).render(
  // StrictMode highlights potential problems in an application by running components twice in development.
  <StrictMode>
    <App />
  </StrictMode>,
)
