// src/components/ui/Toggle.jsx
import React from 'react';

const Toggle = ({ label, description, defaultChecked = false, disabled = false }) => {
  return (
    <div className={`flex items-center justify-between pb-6 border-b border-gray-100 ${disabled ? 'opacity-50 grayscale' : ''}`}>
      <div>
        <h4 className="font-medium text-slate-900">{label}</h4>
        {description && <p className="text-sm text-slate-500 mt-1">{description}</p>}
      </div>
      <label className={`relative inline-flex items-center ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'}`}>
        <input type="checkbox" className="sr-only peer" defaultChecked={defaultChecked} disabled={disabled} />
        <div className="w-12 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-6 peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
      </label>
    </div>
  );
};

export default Toggle;
