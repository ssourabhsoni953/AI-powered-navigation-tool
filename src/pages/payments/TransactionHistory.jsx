// src/pages/payments/TransactionHistory.jsx
import React from 'react';
import PageWrapper from '../../components/ui/PageWrapper';

const TransactionHistory = () => {
  const transactions = [
    { id: 'INV-1001', date: 'Oct 1, 2024', amount: '$14.99', status: 'Paid', plan: 'Pro Subscription' },
    { id: 'INV-0982', date: 'Sep 1, 2024', amount: '$14.99', status: 'Paid', plan: 'Pro Subscription' },
    { id: 'INV-0845', date: 'Aug 1, 2024', amount: '$14.99', status: 'Paid', plan: 'Pro Subscription' },
  ];

  return (
    <PageWrapper title="Transaction History" description="View past invoices and receipts.">
      <div className="overflow-hidden border border-gray-100 rounded-xl">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 text-slate-600 uppercase text-xs font-semibold">
            <tr>
              <th className="px-6 py-3">Invoice</th>
              <th className="px-6 py-3">Description</th>
              <th className="px-6 py-3">Amount</th>
              <th className="px-6 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {transactions.map((t) => (
              <tr key={t.id} className="bg-white hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 font-medium text-slate-900">{t.id}</td>
                <td className="px-6 py-4">
                  <span className="block text-slate-900">{t.plan}</span>
                  <span className="block text-slate-500 text-xs">{t.date}</span>
                </td>
                <td className="px-6 py-4 text-slate-900 font-medium">{t.amount}</td>
                <td className="px-6 py-4">
                  <span className="px-2.5 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
                    {t.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageWrapper>
  );
};

export default TransactionHistory;
