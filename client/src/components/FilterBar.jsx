import React from 'react';
import Select from './Select';

/**
 * Purpose: Provides UI controls to filter and sort the task list.
 * 
 * Why pass filter/sort state down as props?
 * This component doesn't actually FETCH the data. It just updates the filter state 
 * in the parent component (Home.jsx), and the parent triggers the fetch. 
 * This is "lifting state up", a core React pattern.
 */
const FilterBar = ({ filters, onFilterChange }) => {
  
  // Helper to handle changes to our select inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    // We pass the new object to the parent via the onFilterChange prop
    onFilterChange({
      ...filters,
      [name]: value
    });
  };

  return (
    <div className="glass-panel px-4 py-3 rounded-xl mb-6 flex flex-row gap-4 items-center w-full">
      <span className="text-xs font-bold text-gray-600 dark:text-gray-400 tracking-wider">FILTER & SORT</span>
      
      <div className="flex flex-row gap-3">
        <Select
          id="status-filter"
          name="status"
          value={filters.status}
          onChange={handleChange}
          className="w-36 text-sm"
          options={[
            { label: 'All Tasks', value: 'all' },
            { label: 'Pending', value: 'pending' },
            { label: 'In Progress', value: 'in-progress' },
            { label: 'Completed', value: 'completed' },
          ]}
        />

        {/* Sort By */}
        <Select
          id="sort-filter"
          name="sortBy"
          value={filters.sortBy}
          onChange={handleChange}
          className="w-36 text-sm"
          options={[
            { label: 'Newest First', value: '' },
            { label: 'Due Date', value: 'dueDate' },
            { label: 'Priority', value: 'priority' },
          ]}
        />
      </div>
    </div>
  );
};

export default FilterBar;
