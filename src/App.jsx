 // src/App.jsx
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import SettingsSection from './components/SettingsSection';
import Chatbot from './components/Chatbot';

function App() {
  const [highlightedSection, setHighlightedSection] = useState(null);
  const [activeTab, setActiveTab] = useState('account');

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['account', 'privacy', 'notifications', 'general'];
      let current = '';
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 120) {
            current = section;
          }
        }
      }
      if (current) setActiveTab(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      // Small offset to make header visible
      const yOffset = -40; 
      const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({top: y, behavior: 'smooth'});
      
      setHighlightedSection(id);
      setTimeout(() => setHighlightedSection(null), 2500); // Remove highlight after 2.5s
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 font-sans flex relative">
      {/* Sidebar Navigation */}
      <Sidebar activeSection={activeTab} />

      {/* Main Content Area */}
      <main className="ml-64 flex-1">
        <div className="max-w-3xl mx-auto px-10 py-16">
          
          <div className="mb-12">
            <h1 className="text-4xl font-bold tracking-tight text-slate-900">Settings</h1>
            <p className="text-slate-500 mt-3 text-lg">Manage your account settings and preferences.</p>
          </div>

          <div className="space-y-4">
            {/* Account Settings */}
            <SettingsSection 
              id="account" 
              title="Account Settings" 
              description="Update your basic account information and security."
              isHighlighted={highlightedSection === 'account'}
            >
              <div className="grid gap-6">
                <div className="flex items-center justify-between py-2 border-b border-gray-100 pb-6">
                  <div>
                    <h4 className="font-medium text-slate-900">Profile Information</h4>
                    <p className="text-sm text-slate-500 mt-1">Edit your name, username, and bio.</p>
                  </div>
                  <button className="px-5 py-2.5 bg-slate-100 text-slate-700 rounded-xl hover:bg-slate-200 text-sm font-medium transition-colors cursor-pointer">
                    Edit Profile
                  </button>
                </div>
                
                <div className="flex items-center justify-between py-2 border-b border-gray-100 pb-6">
                  <div>
                    <h4 className="font-medium text-slate-900">Change Password</h4>
                    <p className="text-sm text-slate-500 mt-1">Ensure your account uses a strong password.</p>
                  </div>
                  <button className="px-5 py-2.5 border border-gray-200 text-slate-700 rounded-xl hover:bg-slate-50 text-sm font-medium transition-colors shadow-sm cursor-pointer">
                    Update Password
                  </button>
                </div>
                
                <div className="flex items-center justify-between py-2 pt-4">
                  <div>
                    <h4 className="font-medium text-red-600">Danger Zone</h4>
                    <p className="text-sm text-slate-500 mt-1">Deactivate or permanently delete your account.</p>
                  </div>
                  <button className="px-5 py-2.5 bg-red-50 text-red-600 border border-red-100 rounded-xl hover:bg-red-100 text-sm font-medium transition-colors shadow-sm cursor-pointer">
                    Delete Account
                  </button>
                </div>
              </div>
            </SettingsSection>

            {/* Privacy Settings */}
            <SettingsSection 
              id="privacy" 
              title="Privacy Settings" 
              description="Control who can see your activity and the data we collect."
              isHighlighted={highlightedSection === 'privacy'}
            >
              <div className="grid gap-6">
                <div className="flex items-center justify-between pb-6 border-b border-gray-100">
                  <div>
                    <h4 className="font-medium text-slate-900">Private Account</h4>
                    <p className="text-sm text-slate-500 mt-1">Only approved followers can see your posts.</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" />
                    <div className="w-12 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-6 peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between pb-6 border-b border-gray-100">
                  <div>
                    <h4 className="font-medium text-slate-900">Activity Status</h4>
                    <p className="text-sm text-slate-500 mt-1">Let others see when you're online.</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-12 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-6 peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
                
                <div className="pt-2">
                  <button className="flex items-center gap-2 text-blue-600 text-sm font-medium hover:text-blue-700 transition-colors cursor-pointer">
                    Request Data Download
                  </button>
                </div>
              </div>
            </SettingsSection>

            {/* Notification Settings */}
            <SettingsSection 
              id="notifications" 
              title="Notification Settings" 
              description="Choose how we contact you and what alerts you receive."
              isHighlighted={highlightedSection === 'notifications'}
            >
              <div className="grid gap-6">
                <div className="flex items-center justify-between pb-6 border-b border-gray-100">
                  <div>
                    <h4 className="font-medium text-slate-900">Push Notifications</h4>
                    <p className="text-sm text-slate-500 mt-1">Receive alerts directly on your device screen.</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-12 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-6 peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between pb-6 border-b border-gray-100">
                  <div>
                    <h4 className="font-medium text-slate-900">Email Newsletters</h4>
                    <p className="text-sm text-slate-500 mt-1">Get weekly summaries and marketing emails.</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" />
                    <div className="w-12 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-6 peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
                
                <div className="flex items-center justify-between pt-2">
                  <div>
                    <h4 className="font-medium text-slate-900">Security Alerts</h4>
                    <p className="text-sm text-slate-500 mt-1">Get notified about new and suspicious logins.</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-not-allowed opacity-60" title="Security alerts cannot be disabled">
                    <input type="checkbox" className="sr-only peer" defaultChecked disabled />
                    <div className="w-12 h-6 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-6 peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-slate-500"></div>
                  </label>
                </div>
              </div>
            </SettingsSection>

            {/* General Settings */}
            <SettingsSection 
              id="general" 
              title="General Settings" 
              description="Customize your app experience, region, and formats."
              isHighlighted={highlightedSection === 'general'}
            >
              <div className="grid gap-8">
                <div className="grid grid-cols-2 gap-8">
                  <div>
                    <label className="block text-sm font-medium text-slate-900 mb-2">Display Language</label>
                    <select className="bg-slate-50 border border-gray-200 text-slate-900 text-sm rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 block w-full p-3 outline-none transition-all shadow-sm cursor-pointer hover:bg-slate-100/50">
                      <option>English (US)</option>
                      <option>Spanish</option>
                      <option>French</option>
                      <option>Hindi</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-900 mb-2">Region</label>
                    <select className="bg-slate-50 border border-gray-200 text-slate-900 text-sm rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 block w-full p-3 outline-none transition-all shadow-sm cursor-pointer hover:bg-slate-100/50">
                      <option>United States</option>
                      <option>United Kingdom</option>
                      <option>India</option>
                      <option>Australia</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-900 mb-2">Primary Currency</label>
                  <select className="bg-slate-50 border border-gray-200 text-slate-900 text-sm rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 block w-full p-3 outline-none transition-all shadow-sm cursor-pointer hover:bg-slate-100/50">
                    <option>USD ($ - Dollar)</option>
                    <option>INR (₹ - Rupees)</option>
                    <option>EUR (€ - Euro)</option>
                    <option>GBP (£ - Pound)</option>
                  </select>
                  <p className="text-[13px] text-slate-500 mt-2">Prices across the platform will be shown in this currency.</p>
                </div>
              </div>
            </SettingsSection>
            
            {/* Extra padding to allow scrolling past bottom section easily */}
            <div className="h-40 flex items-center justify-center">
              <p className="text-sm text-slate-400">You have reached the end of settings</p>
            </div>

          </div>
        </div>
      </main>

      {/* Floating AI Assistant */}
      <Chatbot scrollToSection={scrollToSection} />
      
    </div>
  );
}

export default App;
