// src/pages/notifications/MarketingPreferences.jsx
import React from 'react';
import PageWrapper from '../../components/ui/PageWrapper';
import Toggle from '../../components/ui/Toggle';

const MarketingPreferences = () => {
  return (
    <PageWrapper title="Marketing Preferences" description="Manage how we present offers and promotions.">
      <Toggle label="Partner Offers" description="Discounts and deals from our trusted network." defaultChecked={false} />
      <Toggle label="Event Invitations" description="Webinars, conferences, and local events." defaultChecked={false} />
      <Toggle label="Beta Testing" description="Invitations to test new, unreleased features." defaultChecked={true} />
    </PageWrapper>
  );
};

export default MarketingPreferences;
