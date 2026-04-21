// src/pages/region/CountryRegion.jsx
import React from 'react';
import PageWrapper from '../../components/ui/PageWrapper';
import SettingRow from '../../components/ui/SettingRow';

const CountryRegion = () => {
  return (
    <PageWrapper title="Country / Region" description="Your region determines localized formats and content.">
      <SettingRow label="Country" description="Select your primary residence.">
        <select className="bg-slate-50 border border-gray-200 text-slate-900 text-sm rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 block w-64 p-2.5 outline-none">
          <option>United States</option>
          <option>United Kingdom</option>
          <option>Canada</option>
          <option>India</option>
          <option>Australia</option>
        </select>
      </SettingRow>

      <SettingRow label="Timezone" description="Used for scheduled posts and notifications." border={false}>
        <select className="bg-slate-50 border border-gray-200 text-slate-900 text-sm rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 block w-64 p-2.5 outline-none">
          <option>Pacific Time (PT) - Los Angeles</option>
          <option>Eastern Time (ET) - New York</option>
          <option>Greenwich Mean Time (GMT) - London</option>
          <option>Indian Standard Time (IST) - New Delhi</option>
        </select>
      </SettingRow>
    </PageWrapper>
  );
};

export default CountryRegion;
