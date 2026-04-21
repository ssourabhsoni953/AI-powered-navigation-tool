// src/pages/account/ChangePassword.jsx
import React from "react";
import PageWrapper from "../../components/ui/PageWrapper";
import SettingRow from "../../components/ui/SettingRow";

const ChangePassword = () => {
  return (
    <PageWrapper
      title="Change Password"
      description="Update your password to keep your account secure."
    >
      <SettingRow label="Current Password" border={false}>
        <input
          type="password"
          placeholder="Enter current password"
          className="w-64 bg-slate-50 border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
        />
      </SettingRow>
      <div className="border-b border-gray-100 pb-6 mb-2"></div>

      <SettingRow label="New Password" border={false}>
        <input
          type="password"
          placeholder="Enter new password"
          className="w-64 bg-slate-50 border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
        />
      </SettingRow>

      <SettingRow label="Confirm New Password" border={false}>
        <input
          type="password"
          placeholder="Confirm new password"
          className="w-64 bg-slate-50 border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
        />
      </SettingRow>

      <div className="pt-6 mt-2 flex justify-between items-center border-t border-gray-100">
        <button className="text-sm text-blue-600 hover:underline">
          Forgot password?
        </button>
        <button className="px-6 py-2 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition shadow-sm">
          Update Password
        </button>
      </div>
    </PageWrapper>
  );
};

export default ChangePassword;
