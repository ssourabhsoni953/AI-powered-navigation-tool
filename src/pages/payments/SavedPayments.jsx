// src/pages/payments/SavedPayments.jsx
import React from 'react';
import PageWrapper from '../../components/ui/PageWrapper';
import { CreditCard, Plus } from 'lucide-react';

const SavedPayments = () => {
  return (
    <PageWrapper title="Saved Payment Methods" description="Manage your credit cards and billing accounts.">
      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 border border-gray-200 rounded-xl">
          <div className="flex items-center gap-4">
            <div className="w-12 h-8 bg-slate-800 rounded flex items-center justify-center">
              <span className="text-white text-xs font-bold font-serif italic">VISA</span>
            </div>
            <div>
              <p className="font-medium text-slate-900 flex gap-2 items-center">
                Visa ending in 4242 
                <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-[10px] uppercase font-bold rounded-full">Default</span>
              </p>
              <p className="text-sm text-slate-500">Expires 12/26</p>
            </div>
          </div>
          <button className="text-sm text-slate-500 font-medium hover:text-slate-900">Edit</button>
        </div>

        <button className="w-full py-4 border-2 border-dashed border-gray-200 rounded-xl flex items-center justify-center gap-2 text-slate-600 font-medium hover:bg-slate-50 hover:border-blue-300 transition-colors">
          <Plus className="w-5 h-5" />
          Add Payment Method
        </button>
      </div>
    </PageWrapper>
  );
};

export default SavedPayments;
