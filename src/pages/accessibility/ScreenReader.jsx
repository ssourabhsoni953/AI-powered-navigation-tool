// src/pages/accessibility/ScreenReader.jsx
import React from 'react';
import PageWrapper from '../../components/ui/PageWrapper';
import Toggle from '../../components/ui/Toggle';

const ScreenReader = () => {
  return (
    <PageWrapper title="Screen Reader Mode" description="Optimize the interface for screen readers like VoiceOver or NVDA.">
      <div className="bg-blue-50 border border-blue-200 text-blue-800 p-4 rounded-xl mb-6">
        <p className="text-sm font-medium">
          Screen Reader Mode simplifies the DOM hierarchy and adds extensive ARIA labels to interactive elements to improve navigation for visually impaired users.
        </p>
      </div>
      <Toggle label="Enable Screen Reader Optimization" description="Reduces nested divs and replaces icon buttons with text." defaultChecked={false} />
      <Toggle label="Auto-Read Notifications" description="Automatically dictate new alerts as they come in." defaultChecked={false} />
    </PageWrapper>
  );
};

export default ScreenReader;
