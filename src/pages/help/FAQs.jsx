// src/pages/help/FAQs.jsx
import React from 'react';
import PageWrapper from '../../components/ui/PageWrapper';
import { Search } from 'lucide-react';

const FAQs = () => {
  const faqs = [
    { q: "How do I change my password?", a: "You can change your password by navigating to Account Settings > Change Password." },
    { q: "Can I use multiple accounts?", a: "Yes, you can register multiple accounts using different email addresses." },
    { q: "How is my data used?", a: "Please review our Privacy Policy and Data Sharing permissions under Privacy & Security." }
  ];

  return (
    <PageWrapper title="Frequently Asked Questions" description="Find quick answers to common issues.">
      <div className="relative mb-8">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
        <input 
          type="text" 
          placeholder="Search help articles..." 
          className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
        />
      </div>

      <div className="space-y-4">
        {faqs.map((faq, idx) => (
          <div key={idx} className="border border-gray-100 rounded-xl p-4">
            <h4 className="font-medium text-slate-900 mb-2">{faq.q}</h4>
            <p className="text-sm text-slate-600">{faq.a}</p>
          </div>
        ))}
      </div>
    </PageWrapper>
  );
};

export default FAQs;
