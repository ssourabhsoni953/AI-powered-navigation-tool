// src/pages/payments/SubscriptionPlans.jsx
import React from 'react';
import PageWrapper from '../../components/ui/PageWrapper';

const SubscriptionPlans = () => {
  return (
    <PageWrapper title="Subscription Plans" description="Choose the plan that fits your needs.">
      <div className="grid md:grid-cols-2 gap-6">
        <div className="border border-gray-200 rounded-2xl p-6 bg-white relative overflow-hidden">
          <h3 className="text-lg font-bold text-slate-900 mb-2">Free Plan</h3>
          <p className="text-3xl font-bold text-slate-900 mb-6">$0<span className="text-sm font-normal text-slate-500">/mo</span></p>
          <ul className="space-y-3 mb-8 text-sm text-slate-600">
            <li className="flex items-center gap-2">✓ Basic profile features</li>
            <li className="flex items-center gap-2">✓ Public visibility</li>
            <li className="flex items-center gap-2">✓ Community support</li>
          </ul>
          <button className="w-full py-2 bg-slate-100 text-slate-700 rounded-xl font-medium" disabled>Current Plan</button>
        </div>

        <div className="border-2 border-blue-600 rounded-2xl p-6 bg-blue-50/30 relative overflow-hidden ring-4 ring-blue-500/10">
          <div className="absolute top-0 right-0 bg-blue-600 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-bl-lg">Popular</div>
          <h3 className="text-lg font-bold text-blue-900 mb-2">Pro Plan</h3>
          <p className="text-3xl font-bold text-blue-900 mb-6">$14.99<span className="text-sm font-normal text-slate-500">/mo</span></p>
          <ul className="space-y-3 mb-8 text-sm text-slate-700">
            <li className="flex items-center gap-2">✓ Everything in Free</li>
            <li className="flex items-center gap-2">✓ Advanced analytics</li>
            <li className="flex items-center gap-2">✓ Priority customer support</li>
            <li className="flex items-center gap-2">✓ Ad-free experience</li>
          </ul>
          <button className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition shadow-sm">Upgrade to Pro</button>
        </div>
      </div>
    </PageWrapper>
  );
};

export default SubscriptionPlans;
