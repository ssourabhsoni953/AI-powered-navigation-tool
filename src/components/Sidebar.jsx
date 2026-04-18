// src/components/Sidebar.jsx
import React from 'react';
import { User, Shield, Bell, Settings } from 'lucide-react';

const Sidebar = ({ activeSection }) => {
  const links = [
    { id: 'account', label: 'Account Settings', icon: User },
    { id: 'privacy', label: 'Privacy Settings', icon: Shield },
    { id: 'notifications', label: 'Notification Settings', icon: Bell },
    { id: 'general', label: 'General Settings', icon: Settings },
  ];

  return (
    <aside className="w-64 fixed top-0 left-0 h-screen bg-white border-r border-gray-200/60 p-6 flex flex-col z-10">
      <div className="flex items-center gap-3 mb-10">
        <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center">
          <Settings className="w-5 h-5 text-white" />
        </div>
        <h1 className="text-xl font-semibold tracking-tight text-slate-900">ConfigHub</h1>
      </div>
      
      <nav className="flex flex-col gap-2 relative">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = activeSection === link.id;
          
          return (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                isActive 
                  ? 'bg-blue-50 text-blue-700 font-medium scale-[1.02]' 
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-blue-600' : 'text-slate-400'}`} />
              {link.label}
            </a>
          );
        })}
      </nav>
      
      <div className="mt-auto pt-6 border-t border-gray-100">
        <div className="flex items-center gap-3 px-2 cursor-pointer hover:bg-slate-50 p-2 rounded-xl transition-colors">
          <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden">
             <img src="https://i.pravatar.cc/100?img=33" alt="Avatar" className="w-full h-full object-cover" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-900">Jane Doe</p>
            <p className="text-xs text-slate-500">Pro Plan</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
