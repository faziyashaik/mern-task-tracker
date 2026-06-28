import React from 'react';
import { CheckSquare, Sun, Moon } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

/**
 * Purpose: Top navigation bar for the application.
 */
const Navbar = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="glass-panel sticky top-0 z-50 border-b-0 border-t-0 border-l-0 border-r-0 border-b border-dark-border">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo / Brand */}
          <div className="flex items-center space-x-2 group cursor-pointer">
            <CheckSquare className="h-6 w-6 text-brand-400" />
            <h1 className="text-lg font-bold text-gray-900 dark:text-white tracking-tight">
              Task<span className="text-brand-400">Tracker</span>
            </h1>
          </div>
          
          <div className="flex items-center space-x-4 text-xs font-medium text-gray-500 dark:text-gray-400">
            <button 
              onClick={toggleTheme}
              className="p-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-white/5 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <span className="px-3 py-1 rounded-full bg-gray-100 border border-gray-200 dark:bg-dark-card dark:border-dark-border">
              v2.9 Premium
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
