// src/pages/region/Language.jsx
import React from 'react';
import PageWrapper from '../../components/ui/PageWrapper';

const Language = () => {
  const languages = [
    { code: 'en-US', name: 'English (US)' },
    { code: 'en-UK', name: 'English (UK)' },
    { code: 'es', name: 'Español' },
    { code: 'fr', name: 'Français' },
    { code: 'hi', name: 'Hindi (हिंदी)' },
    { code: 'ja', name: 'Japanese (日本語)' },
  ];

  return (
    <PageWrapper title="Language Selection" description="Choose the language for the platform interface.">
      <div className="space-y-4">
        {languages.map(lang => (
          <label key={lang.code} className="flex items-center justify-between p-4 border border-gray-100 rounded-xl hover:bg-slate-50 cursor-pointer transition">
            <span className="font-medium text-slate-900">{lang.name}</span>
            <input type="radio" name="language" value={lang.code} defaultChecked={lang.code === 'en-US'} className="w-5 h-5 text-blue-600 focus:ring-blue-500 border-gray-300" />
          </label>
        ))}
      </div>
    </PageWrapper>
  );
};

export default Language;
