// src/pages/accessibility/HighContrast.jsx
import React from 'react';
import PageWrapper from '../../components/ui/PageWrapper';
import Toggle from '../../components/ui/Toggle';

const HighContrast = () => {
  return (
    <PageWrapper title="High Contrast Mode" description="Increase contrast for better readability.">
      <Toggle label="High Contrast Theme" description="Change colors to improve legibility (e.g., pure black on white)." defaultChecked={false} />
      <Toggle label="Bold Text" description="Use bolder font weights throughout the application." defaultChecked={false} />
      <Toggle label="Reduce Transparencies" description="Disable glassmorphism and blurred backgrounds." defaultChecked={true} />
    </PageWrapper>
  );
};

export default HighContrast;
