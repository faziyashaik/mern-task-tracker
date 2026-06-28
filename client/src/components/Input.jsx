import React, { forwardRef } from 'react';

/**
 * Purpose: A reusable Input component.
 * 
 * Why use forwardRef?
 * In React, if a parent component needs to directly access the DOM element of a child 
 * (like focusing an input, or using it with React Hook Form), we can't just pass 'ref' 
 * as a normal prop. forwardRef allows this component to take a 'ref' from its parent 
 * and attach it to the actual <input> HTML element.
 */
const Input = forwardRef(({ 
  label, 
  id, 
  error, 
  type = 'text', 
  className = '', 
  ...props 
}, ref) => {
  return (
    <div className={`flex flex-col w-full ${className}`}>
      {/* If a label is provided, render it */}
      {label && (
        <label htmlFor={id} className="mb-1 text-sm font-medium text-gray-300">
          {label}
        </label>
      )}
      
      <input
        ref={ref}
        id={id}
        type={type}
        className={`px-3 py-2 rounded-xl focus:outline-none transition-colors ${
          error ? 'border border-red-500 bg-red-900/20 text-white' : 'input-glass'
        }`}
        {...props}
      />
      
      {/* If there's an error message, show it in red below the input */}
      {error && (
        <span className="mt-1 text-xs text-red-400">{error}</span>
      )}
    </div>
  );
});

// Setting displayName is a good practice when using forwardRef, 
// so the component doesn't show up as 'Anonymous' in React DevTools.
Input.displayName = 'Input';

export default Input;
