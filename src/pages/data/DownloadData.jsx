// src/pages/data/DownloadData.jsx
import React from 'react';
import PageWrapper from '../../components/ui/PageWrapper';
import { Download } from 'lucide-react';

const DownloadData = () => {
  return (
    <PageWrapper title="Download Your Data" description="Get a copy of what you've shared with us.">
      <div className="space-y-6">
        <p className="text-sm text-slate-700">
          We'll email you a link to a file with your photos, comments, profile information, and more. We may take up to 48 hours to collect this data and send it to you.
        </p>
        
        <div>
          <label className="block text-sm font-medium text-slate-900 mb-2">Format</label>
          <select className="bg-slate-50 border border-gray-200 text-slate-900 text-sm rounded-lg w-full p-2.5 outline-none mb-4">
            <option>HTML (Easy to view offline)</option>
            <option>JSON (Easy to import to other services)</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-900 mb-2">Media Quality</label>
          <select className="bg-slate-50 border border-gray-200 text-slate-900 text-sm rounded-lg w-full p-2.5 outline-none">
            <option>High (Takes longer to download)</option>
            <option>Medium</option>
            <option>Low (Faster download)</option>
          </select>
        </div>

        <button className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition">
          <Download className="w-4 h-4" />
          Request Download
        </button>
      </div>
    </PageWrapper>
  );
};

export default DownloadData;
