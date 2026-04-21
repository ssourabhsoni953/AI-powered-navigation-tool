// src/pages/region/Currency.jsx
import React from 'react';
import PageWrapper from '../../components/ui/PageWrapper';

const Currency = () => {
  const currencies = [
    { code: 'USD', symbol: '$', name: 'US Dollar', active: true },
    { code: 'EUR', symbol: '€', name: 'Euro', active: false },
    { code: 'GBP', symbol: '£', name: 'British Pound', active: false },
    { code: 'INR', symbol: '₹', name: 'Indian Rupee', active: false },
    { code: 'CAD', symbol: '$', name: 'Canadian Dollar', active: false },
    { code: 'AUD', symbol: '$', name: 'Australian Dollar', active: false },
  ];

  return (
    <PageWrapper title="Currency Settings" description="Select the currency you want to use for browsing prices and billing.">
      <div className="grid grid-cols-2 gap-4">
        {currencies.map(currency => (
          <label key={currency.code} className={`flex items-start gap-4 p-4 border rounded-xl cursor-pointer transition ${currency.active ? 'border-blue-500 ring-2 ring-blue-500/20 bg-blue-50/50' : 'border-gray-200 hover:bg-slate-50'}`}>
            <input type="radio" name="currency" value={currency.code} defaultChecked={currency.active} className="mt-1" />
            <div>
              <div className="font-semibold text-slate-900 flex gap-2">
                {currency.code} ({currency.symbol})
              </div>
              <div className="text-sm text-slate-500">{currency.name}</div>
            </div>
          </label>
        ))}
      </div>
      <p className="text-sm text-slate-500 mt-6 pt-6 border-t border-gray-100">
        Note: Changing your primary currency will update all displayed prices across the application immediately, but active subscriptions will continue to be billed in their original currency.
      </p>
    </PageWrapper>
  );
};

export default Currency;
