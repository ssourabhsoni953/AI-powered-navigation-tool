// src/pages/notifications/EmailNotifications.jsx
import React from 'react';
import PageWrapper from '../../components/ui/PageWrapper';
import Toggle from '../../components/ui/Toggle';

const EmailNotifications = () => {
  return (
    <PageWrapper title="Email Notifications" description="Manage what we send to your inbox.">
      <Toggle label="Account Activity" description="Logins, password changes, and security alerts." defaultChecked={true} disabled={true} />
      <Toggle label="Updates & Features" description="News about new product features." defaultChecked={true} />
      <Toggle label="Weekly Digest" description="A summary of your activity from the past week." defaultChecked={false} />
      <Toggle label="Feedback & Surveys" description="Help us improve by sharing your thoughts." defaultChecked={false} />
    </PageWrapper>
  );
};

export default EmailNotifications;
