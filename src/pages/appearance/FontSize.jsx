// src/pages/appearance/FontSize.jsx
import React, { useState } from 'react';
import PageWrapper from '../../components/ui/PageWrapper';

const FontSize = () => {
  const [size, setSize] = useState('medium');

  return (
    <PageWrapper title="Font Size & Scaling" description="Adjust text sizes for readability.">
      <div className="space-y-8">
        <div>
          <label className="block text-sm font-medium text-slate-900 mb-4">Select Size</label>
          <input 
            type="range" 
            min="1" max="5" 
            defaultValue="3" 
            onChange={(e) => {
              const sizes = ['xs', 'sm', 'medium', 'lg', 'xl'];
              setSize(sizes[e.target.value - 1]);
            }}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
          />
          <div className="flex justify-between text-xs text-slate-500 mt-2 font-medium">
            <span>Small</span>
            <span>Default</span>
            <span>Large</span>
          </div>
        </div>

        <div className="bg-slate-50 border border-gray-100 rounded-xl p-6">
          <p className="text-slate-500 text-sm mb-4">Preview:</p>
          <div className={`transition-all ${size === 'xs' ? 'text-xs' : size === 'sm' ? 'text-sm' : size === 'lg' ? 'text-lg' : size === 'xl' ? 'text-xl' : 'text-base'}`}>
            <h4 className="font-semibold text-slate-900 mb-2">The quick brown fox jumps over the lazy dog.</h4>
            <p className="text-slate-700">
              This is a preview of how the text will appear throughout the application based on your selected font size. Adjust the slider above to see the changes in real-time.
            </p>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
};

export default FontSize;
