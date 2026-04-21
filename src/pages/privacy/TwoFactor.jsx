// src/pages/privacy/TwoFactor.jsx
import React from 'react';
import PageWrapper from '../../components/ui/PageWrapper';
import SettingRow from '../../components/ui/SettingRow';
import Toggle from '../../components/ui/Toggle';

const TwoFactor = () => {
  return (
    <PageWrapper title="Two-Factor Authentication" description="Add an extra layer of security to your account.">
      <div className="bg-slate-50 p-4 rounded-xl border border-gray-100 mb-6">
        <p className="text-sm text-slate-700">
          Two-factor authentication protects your account by requiring an additional code when you log in on a device we don't recognize.
        </p>
      </div>

      <Toggle 
        label="Authenticator App (Recommended)" 
        description="We'll ask for a login code from an authentication app like Google Authenticator."
        defaultChecked={true}
      />
      
      <Toggle 
        label="Text Message (SMS)" 
        description="We'll send a login code to your verified mobile number."
        defaultChecked={false}
      />

      <SettingRow label="Recovery Codes" description="Use these if you lose access to your phone." border={false}>
        <button className="px-4 py-2 border border-gray-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition">
          View Codes
        </button>
      </SettingRow>
    </PageWrapper>
  );
};

export default TwoFactor;
