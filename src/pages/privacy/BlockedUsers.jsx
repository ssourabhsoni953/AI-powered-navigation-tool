// src/pages/privacy/BlockedUsers.jsx
import React from 'react';
import PageWrapper from '../../components/ui/PageWrapper';

const BlockedUsers = () => {
  return (
    <PageWrapper title="Blocked Users" description="Manage accounts you've blocked.">
      <div className="bg-slate-50 border border-gray-100 rounded-xl p-8 flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 bg-slate-200 rounded-full flex items-center justify-center mb-4">
          <span className="text-2xl">🚫</span>
        </div>
        <h3 className="text-lg font-medium text-slate-900 mb-1">No blocked users</h3>
        <p className="text-slate-500 text-sm max-w-sm">
          When you block someone, they won't be able to see your profile, posts, or message you.
        </p>
      </div>
    </PageWrapper>
  );
};

export default BlockedUsers;
