// src/pages/privacy/DataSharing.jsx
import React from 'react';
import PageWrapper from '../../components/ui/PageWrapper';
import Toggle from '../../components/ui/Toggle';

const DataSharing = () => {
  return (
    <PageWrapper title="Data Sharing Permissions" description="Control how your data is used across integrations.">
      <Toggle 
        label="Share with Analytics Partners" 
        description="Allow us to share technical data to help improve performance."
        defaultChecked={true}
      />
      
      <Toggle 
        label="Personalized Ads" 
        description="Receive ads based on your activity and interests."
        defaultChecked={false}
      />
      
      <Toggle 
        label="Third-Party Integrations" 
        description="Allow connected apps to read your basic profile information."
        defaultChecked={true} 
      />
    </PageWrapper>
  );
};

export default DataSharing;
