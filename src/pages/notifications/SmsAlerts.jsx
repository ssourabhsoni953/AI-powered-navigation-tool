// src/pages/notifications/SmsAlerts.jsx
import React from 'react';
import PageWrapper from '../../components/ui/PageWrapper';
import SettingRow from '../../components/ui/SettingRow';
import Toggle from '../../components/ui/Toggle';

const SmsAlerts = () => {
  return (
    <PageWrapper title="SMS Alerts" description="Get important notifications via text message.">
      <SettingRow label="Verified Phone Number" description="Where we'll send SMS alerts.">
        <div className="flex gap-2 items-center">
          <input type="text" disabled value="+1 (***) ***-1234" className="w-48 bg-slate-100 border border-gray-200 text-slate-500 rounded-lg px-3 py-2 text-sm outline-none" />
          <button className="text-blue-600 text-sm font-medium hover:underline">Update</button>
        </div>
      </SettingRow>

      <Toggle label="Account Security Alerts" description="Login attempts from new devices." defaultChecked={true} />
      <Toggle label="Payment Reminders" description="Upcoming bill or expiring card notifications." defaultChecked={false} />
    </PageWrapper>
  );
};

export default SmsAlerts;
