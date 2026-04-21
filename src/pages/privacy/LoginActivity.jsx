// src/pages/privacy/LoginActivity.jsx
import React from 'react';
import PageWrapper from '../../components/ui/PageWrapper';

const LoginActivity = () => {
  const sessions = [
    { id: 1, device: 'MacBook Pro', location: 'San Francisco, CA', time: 'Active now', icon: '💻', current: true },
    { id: 2, device: 'iPhone 14', location: 'San Francisco, CA', time: '2 hours ago', icon: '📱', current: false },
    { id: 3, device: 'Windows PC', location: 'New York, NY', time: '3 days ago', icon: '🖥️', current: false },
  ];

  return (
    <PageWrapper title="Login Activity" description="Review where you're logged in.">
      <div className="space-y-4">
        {sessions.map((session) => (
          <div key={session.id} className="flex items-center justify-between p-4 border border-gray-100 rounded-xl hover:bg-slate-50 transition">
            <div className="flex items-center gap-4">
              <div className="text-2xl">{session.icon}</div>
              <div>
                <h4 className="font-medium text-slate-900 flex items-center gap-2">
                  {session.device}
                  {session.current && <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-bold uppercase tracking-wider">Current</span>}
                </h4>
                <p className="text-sm text-slate-500">{session.location} • {session.time}</p>
              </div>
            </div>
            {!session.current && (
              <button className="text-sm text-red-600 font-medium hover:bg-red-50 px-3 py-1.5 rounded-lg transition">
                Log Out
              </button>
            )}
          </div>
        ))}
      </div>
      
      <div className="pt-6 mt-4 border-t border-gray-100">
        <button className="w-full py-2.5 text-center text-red-600 font-medium border border-red-200 rounded-xl hover:bg-red-50 transition">
          Log Out of All Other Devices
        </button>
      </div>
    </PageWrapper>
  );
};

export default LoginActivity;
