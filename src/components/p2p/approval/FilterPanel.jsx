import { motion } from 'framer-motion';
import { useState } from 'react';

function FilterPanel({ isVisible, onApplyFilters }) {
  const [department, setDepartment] = useState('');
  const [minAmount, setMinAmount] = useState('');
  const [maxAmount, setMaxAmount] = useState('');
  const [creator, setCreator] = useState('');

  if (!isVisible) return null;
  
  const handleApply = () => {
    onApplyFilters({
      department,
      amountRange: { min: minAmount, max: maxAmount },
      creator
    });
  };
  
  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
      className="bg-gray-50 p-4 rounded-lg"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Department
          </label>
          <select 
            className="input"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
          >
            <option value="">All Departments</option>
            <option value="IT">IT</option>
            <option value="Marketing">Marketing</option>
            <option value="Operations">Operations</option>
            <option value="Finance">Finance</option>
            <option value="HR">HR</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Amount Range
          </label>
          <div className="flex space-x-2">
            <input 
              type="number" 
              placeholder="Min" 
              className="input w-1/2"
              value={minAmount}
              onChange={(e) => setMinAmount(e.target.value)}
            />
            <input 
              type="number" 
              placeholder="Max" 
              className="input w-1/2"
              value={maxAmount}
              onChange={(e) => setMaxAmount(e.target.value)}
            />
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Created By
          </label>
          <input 
            type="text" 
            placeholder="Search by creator" 
            className="input"
            value={creator}
            onChange={(e) => setCreator(e.target.value)}
          />
        </div>
      </div>
      
      <div className="flex justify-end mt-4">
        <button 
          onClick={handleApply}
          className="btn-primary text-sm"
        >
          Apply Filters
        </button>
      </div>
    </motion.div>
  );
}

export default FilterPanel;