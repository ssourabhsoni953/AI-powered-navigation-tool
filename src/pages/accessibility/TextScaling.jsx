// src/pages/accessibility/TextScaling.jsx
import React from 'react';
import PageWrapper from '../../components/ui/PageWrapper';
import Toggle from '../../components/ui/Toggle';

const TextScaling = () => {
  return (
    <PageWrapper title="Zoom & Spacing" description="Adjust spacing to make targets easier to hit.">
      <Toggle label="Increase Touch Targets" description="Adds extra padding around buttons and links for mobile users." defaultChecked={true} />
      <Toggle label="Disable Custom Scrollbars" description="Use default browser scrollbars for native accessibility." defaultChecked={false} />
    </PageWrapper>
  );
};

export default TextScaling;
