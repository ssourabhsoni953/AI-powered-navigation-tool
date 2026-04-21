// src/pages/appearance/LayoutPreferences.jsx
import React from 'react';
import PageWrapper from '../../components/ui/PageWrapper';
import Toggle from '../../components/ui/Toggle';

const LayoutPreferences = () => {
  return (
    <PageWrapper title="Layout Preferences" description="Customize how UI elements are displayed.">
      <Toggle label="Compact Mode" description="Reduce padding and margins to show more content." defaultChecked={false} />
      <Toggle label="Hide Sidebar Automatically" description="Collapse the sidebar on smaller screens." defaultChecked={true} />
      <Toggle label="Animations & Transitions" description="Enable smooth UI animations." defaultChecked={true} />
      
      <div className="pt-4 border-t border-gray-100 mt-4">
        <label className="block text-sm font-medium text-slate-900 mb-3">Feed View Style</label>
        <div className="flex gap-4">
          <label className="flex-1 border border-blue-500 ring-2 ring-blue-500/20 bg-blue-50/50 rounded-xl p-4 cursor-pointer">
            <span className="block font-medium text-blue-900">List View</span>
            <span className="text-sm text-blue-700">Standard scrolling list</span>
          </label>
          <label className="flex-1 border border-gray-200 hover:border-gray-300 rounded-xl p-4 cursor-pointer">
            <span className="block font-medium text-slate-900">Grid View</span>
            <span className="text-sm text-slate-500">Compact photo grid</span>
          </label>
        </div>
      </div>
    </PageWrapper>
  );
};

export default LayoutPreferences;
