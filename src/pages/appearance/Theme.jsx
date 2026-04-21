// src/pages/appearance/Theme.jsx
import React, { useState } from 'react';
import PageWrapper from '../../components/ui/PageWrapper';
import { Sun, Moon, Laptop } from 'lucide-react';

const Theme = () => {
  const [active, setActive] = useState('system');

  return (
    <PageWrapper title="Theme Preferences" description="Customize how the platform looks.">
      <div className="grid grid-cols-3 gap-6">
        <label className={`cursor-pointer border rounded-2xl p-4 flex flex-col items-center gap-4 transition-all ${active === 'light' ? 'border-blue-500 ring-2 ring-blue-500/20 bg-blue-50/50' : 'border-gray-200 hover:border-blue-300'}`}>
          <input type="radio" name="theme" value="light" className="sr-only" onChange={() => setActive('light')} checked={active === 'light'} />
          <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-slate-700">
            <Sun className="w-8 h-8" />
          </div>
          <span className="font-medium text-slate-800">Light Mode</span>
        </label>

        <label className={`cursor-pointer border rounded-2xl p-4 flex flex-col items-center gap-4 transition-all ${active === 'dark' ? 'border-blue-500 ring-2 ring-blue-500/20 bg-blue-50/50' : 'border-gray-200 hover:border-blue-300'}`}>
          <input type="radio" name="theme" value="dark" className="sr-only" onChange={() => setActive('dark')} checked={active === 'dark'} />
          <div className="w-16 h-16 rounded-full bg-slate-900 flex items-center justify-center text-white">
            <Moon className="w-8 h-8" />
          </div>
          <span className="font-medium text-slate-800">Dark Mode</span>
        </label>

        <label className={`cursor-pointer border rounded-2xl p-4 flex flex-col items-center gap-4 transition-all ${active === 'system' ? 'border-blue-500 ring-2 ring-blue-500/20 bg-blue-50/50' : 'border-gray-200 hover:border-blue-300'}`}>
          <input type="radio" name="theme" value="system" className="sr-only" onChange={() => setActive('system')} checked={active === 'system'} />
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-slate-100 to-slate-900 flex items-center justify-center text-white/80 mix-blend-difference">
            <Laptop className="w-8 h-8" />
          </div>
          <span className="font-medium text-slate-800">System</span>
        </label>
      </div>
      
      <p className="text-sm text-slate-500 mt-6 pt-6 border-t border-gray-100">
        If 'System' is selected, the theme will automatically adapt based on your device's operating system settings.
      </p>
    </PageWrapper>
  );
};

export default Theme;
