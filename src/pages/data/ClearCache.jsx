// src/pages/data/ClearCache.jsx
import React from 'react';
import PageWrapper from '../../components/ui/PageWrapper';
import { Trash2 } from 'lucide-react';

const ClearCache = () => {
  return (
    <PageWrapper title="Clear Cache" description="Free up local space by removing temporary files.">
      <div className="flex items-center justify-between p-4 border border-gray-100 rounded-xl bg-slate-50 mb-6">
        <div>
          <h4 className="font-medium text-slate-900">Current Cache Size</h4>
          <p className="text-sm text-slate-500">Cached images and scripts</p>
        </div>
        <div className="text-xl font-bold text-slate-900">142 MB</div>
      </div>
      
      <p className="text-sm text-slate-600 mb-6">
        Clearing your cache will not delete your account data, messages, or downloaded data. It may cause images to load slightly slower the next time you view them.
      </p>

      <button className="flex items-center gap-2 px-5 py-2.5 text-red-600 border border-red-200 bg-red-50 hover:bg-red-100 rounded-xl text-sm font-medium transition cursor-pointer">
        <Trash2 className="w-4 h-4" />
        Clear Local Cache
      </button>
    </PageWrapper>
  );
};

export default ClearCache;
