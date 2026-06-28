import React, { forwardRef } from 'react';

/**
 * Purpose: A reusable Select component for dropdown menus.
 */
const Select = forwardRef(({ 
  label, 
  id, 
  error, 
  options, 
  className = '', 
  ...props 
}, ref) => {
  return (
    <div className={`flex flex-col w-full ${className}`}>
      {label && (
        <label htmlFor={id} className="mb-1 text-sm font-medium text-gray-300">
          {label}
        </label>
      )}
      
      <select
        ref={ref}
        id={id}
        className={`px-3 py-2 rounded-xl focus:outline-none transition-colors appearance-none ${
          error ? 'border border-red-500 bg-red-900/20 text-white' : 'input-glass'
        }`}
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value} className="bg-dark-bg text-white">
            {opt.label}
          </option>
        ))}
      </select>
      
      {error && (
        <span className="mt-1 text-xs text-red-400">{error}</span>
      )}
    </div>
  );
});

Select.displayName = 'Select';

export default Select;
