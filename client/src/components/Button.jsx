import React from 'react';

/**
 * Purpose: A reusable Button component.
 * 
 * Why a reusable component?
 * Instead of rewriting <button className="bg-blue-500 text-white rounded px-4 py-2 hover:bg-blue-600 transition-colors..."> 
 * every single time we need a button, we define it once here. If we decide to change our primary button color 
 * from blue to green, we only change it in this one file, and the entire app updates. This is the core principle of React!
 */
const Button = ({ 
  children, 
  onClick, 
  type = 'button', 
  variant = 'primary', // 'primary', 'secondary', or 'danger'
  className = '', 
  disabled = false 
}) => {
  // Base classes that all buttons share
  const baseClasses = 'px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed active:scale-95';
  
  // Specific classes depending on the requested variant
  const variants = {
    primary: 'bg-gradient-to-br from-brand-500 to-brand-600 text-white hover:from-brand-400 hover:to-brand-500 shadow-md shadow-brand-500/20 border border-brand-500/10 dark:border-white/5',
    secondary: 'bg-white dark:bg-dark-card text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-dark-border hover:bg-gray-50 dark:hover:bg-dark-border hover:text-gray-900 dark:hover:text-white',
    danger: 'bg-red-50 text-red-600 border border-red-200 hover:bg-red-100 dark:bg-red-500/10 dark:text-red-400 dark:border-red-500/20 dark:hover:bg-red-500/20 dark:hover:text-red-300',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
