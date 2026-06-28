import React from 'react';
import Home from './pages/Home';
import { useTheme } from './hooks/useTheme';

function App() {
  // Initialize theme on app load
  useTheme();

  return (
    <div className="w-full min-h-screen">
      <Home />
    </div>
  );
}

export default App;
