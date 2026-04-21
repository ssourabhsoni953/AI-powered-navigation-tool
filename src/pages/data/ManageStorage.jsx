// src/pages/data/ManageStorage.jsx
import React from 'react';
import PageWrapper from '../../components/ui/PageWrapper';

const ManageStorage = () => {
  return (
    <PageWrapper title="Manage Storage" description="Review how much server space you're using.">
      <div className="mb-8">
        <div className="flex justify-between text-sm font-medium mb-2">
          <span className="text-slate-900">4.2 GB Used</span>
          <span className="text-slate-500">15 GB Total (Free Plan)</span>
        </div>
        <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden flex">
          <div className="h-full bg-blue-500" style={{ width: '15%' }} title="Images"></div>
          <div className="h-full bg-purple-500" style={{ width: '8%' }} title="Videos"></div>
          <div className="h-full bg-emerald-500" style={{ width: '5%' }} title="Documents"></div>
        </div>
        <div className="flex gap-4 mt-3 text-xs text-slate-500">
          <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-500"></span> Images</div>
          <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-purple-500"></span> Videos</div>
          <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500"></span> Documents</div>
        </div>
      </div>

      <div className="space-y-4">
        <button className="w-full text-left p-4 border border-gray-100 rounded-xl hover:bg-slate-50 transition flex justify-between items-center cursor-pointer">
          <div>
            <h4 className="font-medium text-slate-900">Review Large Files</h4>
            <p className="text-sm text-slate-500">Find and delete items over 50MB</p>
          </div>
          <span className="text-slate-400">→</span>
        </button>
      </div>
    </PageWrapper>
  );
};

export default ManageStorage;
