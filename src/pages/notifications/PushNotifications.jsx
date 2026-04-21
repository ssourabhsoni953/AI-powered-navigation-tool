// src/pages/notifications/PushNotifications.jsx
import React from 'react';
import PageWrapper from '../../components/ui/PageWrapper';
import Toggle from '../../components/ui/Toggle';

const PushNotifications = () => {
  return (
    <PageWrapper title="Push Notifications" description="Control what alerts you see on your device.">
      <div className="bg-slate-50 border border-gray-100 p-4 rounded-xl mb-6">
        <p className="text-sm text-slate-600">
          Make sure your browser or device has push notifications enabled for this site.
        </p>
      </div>
      
      <Toggle label="Direct Messages" description="When someone sends you a direct message." defaultChecked={true} />
      <Toggle label="Mentions" description="When someone tags or mentions you." defaultChecked={true} />
      <Toggle label="New Followers" description="When someone follows your account." defaultChecked={false} />
      <Toggle label="App Updates" description="Important system changes and updates." defaultChecked={true} />
    </PageWrapper>
  );
};

export default PushNotifications;
