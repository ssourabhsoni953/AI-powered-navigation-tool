// src/pages/help/ReportProblem.jsx
import React from 'react';
import PageWrapper from '../../components/ui/PageWrapper';

const ReportProblem = () => {
  return (
    <PageWrapper title="Report a Problem" description="Found a bug? Let us know so we can fix it.">
      <form className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-slate-900 mb-2">What kind of problem are you experiencing?</label>
          <select className="bg-slate-50 border border-gray-200 text-slate-900 text-sm rounded-lg w-full p-2.5 outline-none">
            <option>Something isn't working right</option>
            <option>Spam or Abuse</option>
            <option>Billing issue</option>
            <option>Suggestion for a feature</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-900 mb-2">Description</label>
          <textarea 
            rows="5"
            placeholder="Please provide as much detail as possible..."
            className="w-full bg-slate-50 border border-gray-200 rounded-lg p-3 text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 resize-none"
          ></textarea>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-900 mb-2">Add Screenshot (Optional)</label>
          <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 flex flex-col items-center justify-center text-center hover:bg-slate-50 transition cursor-pointer">
            <span className="text-2xl mb-2">📸</span>
            <p className="text-sm font-medium text-slate-900">Click to upload or drag & drop</p>
            <p className="text-xs text-slate-500 mt-1">PNG, JPG up to 5MB</p>
          </div>
        </div>

        <button type="button" className="w-full py-2.5 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition shadow-sm">
          Submit Report
        </button>
      </form>
    </PageWrapper>
  );
};

export default ReportProblem;
