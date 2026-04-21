// src/pages/account/ProfileInfo.jsx
import React from 'react';
import PageWrapper from '../../components/ui/PageWrapper';
import SettingRow from '../../components/ui/SettingRow';

const ProfileInfo = () => {
  return (
    <PageWrapper title="Profile Info" description="Manage your public profile details.">
      <div className="flex items-center gap-6 pb-6 border-b border-gray-100">
        <div className="w-20 h-20 rounded-full bg-slate-200 overflow-hidden">
          <img src="https://i.pravatar.cc/150?img=33" alt="Avatar" className="w-full h-full object-cover" />
        </div>
        <div>
          <button className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-100 transition">
            Change Avatar
          </button>
          <button className="px-4 py-2 text-slate-500 rounded-lg text-sm font-medium hover:text-slate-700 transition ml-2">
            Remove
          </button>
        </div>
      </div>

      <SettingRow label="Name">
        <input type="text" defaultValue="Jane Doe" className="w-64 bg-slate-50 border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500" />
      </SettingRow>

      <SettingRow label="Username">
        <input type="text" defaultValue="@janedoe" className="w-64 bg-slate-50 border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500" />
      </SettingRow>

      <SettingRow label="Email Address">
        <input type="email" defaultValue="jane.doe@example.com" className="w-64 bg-slate-50 border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500" />
      </SettingRow>

      <div className="pt-4 flex justify-end">
        <button className="px-6 py-2 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition shadow-sm">
          Save Changes
        </button>
      </div>
    </PageWrapper>
  );
};

export default ProfileInfo;
