// src/components/ui/SettingRow.jsx
import React from 'react';

const SettingRow = ({ label, description, children, border = true }) => {
  return (
    <div className={`flex items-center justify-between py-2 ${border ? 'border-b border-gray-100 pb-6' : ''}`}>
      <div className="flex-1 mr-4">
        <h4 className="font-medium text-slate-900">{label}</h4>
        {description && <p className="text-sm text-slate-500 mt-1">{description}</p>}
      </div>
      <div>
        {children}
      </div>
    </div>
  );
};

export default SettingRow;
