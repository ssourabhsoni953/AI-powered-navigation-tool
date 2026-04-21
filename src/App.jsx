// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Chatbot from './components/Chatbot';
import Breadcrumb from './components/Breadcrumb';

// Import Pages
import ProfileInfo from './pages/account/ProfileInfo';
import ChangePassword from './pages/account/ChangePassword';
import DeleteAccount from './pages/account/DeleteAccount';

import TwoFactor from './pages/privacy/TwoFactor';
import LoginActivity from './pages/privacy/LoginActivity';
import BlockedUsers from './pages/privacy/BlockedUsers';
import DataSharing from './pages/privacy/DataSharing';

import EmailNotifications from './pages/notifications/EmailNotifications';
import PushNotifications from './pages/notifications/PushNotifications';
import SmsAlerts from './pages/notifications/SmsAlerts';
import MarketingPreferences from './pages/notifications/MarketingPreferences';

import Theme from './pages/appearance/Theme';
import FontSize from './pages/appearance/FontSize';
import LayoutPreferences from './pages/appearance/LayoutPreferences';

import SavedPayments from './pages/payments/SavedPayments';
import TransactionHistory from './pages/payments/TransactionHistory';
import SubscriptionPlans from './pages/payments/SubscriptionPlans';

import Language from './pages/region/Language';
import CountryRegion from './pages/region/CountryRegion';
import Currency from './pages/region/Currency';

import ScreenReader from './pages/accessibility/ScreenReader';
import HighContrast from './pages/accessibility/HighContrast';
import TextScaling from './pages/accessibility/TextScaling';

import DownloadData from './pages/data/DownloadData';
import ClearCache from './pages/data/ClearCache';
import ManageStorage from './pages/data/ManageStorage';

import FAQs from './pages/help/FAQs';
import ContactSupport from './pages/help/ContactSupport';
import ReportProblem from './pages/help/ReportProblem';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#f8fafc] text-slate-800 font-sans flex relative">
        <Sidebar />

        <main className="ml-72 flex-1">
          <div className="max-w-4xl mx-auto px-10 py-10 min-h-screen">
            <Breadcrumb />
            
            <Routes>
              {/* Redirect root setting to first page */}
              <Route path="/" element={<Navigate to="/settings/account/profile" replace />} />
              <Route path="/settings" element={<Navigate to="/settings/account/profile" replace />} />

              {/* Account */}
              <Route path="/settings/account/profile" element={<ProfileInfo />} />
              <Route path="/settings/account/password" element={<ChangePassword />} />
              <Route path="/settings/account/delete" element={<DeleteAccount />} />

              {/* Privacy */}
              <Route path="/settings/privacy/two-factor" element={<TwoFactor />} />
              <Route path="/settings/privacy/login-activity" element={<LoginActivity />} />
              <Route path="/settings/privacy/blocked" element={<BlockedUsers />} />
              <Route path="/settings/privacy/data-sharing" element={<DataSharing />} />

              {/* Notifications */}
              <Route path="/settings/notifications/email" element={<EmailNotifications />} />
              <Route path="/settings/notifications/push" element={<PushNotifications />} />
              <Route path="/settings/notifications/sms" element={<SmsAlerts />} />
              <Route path="/settings/notifications/marketing" element={<MarketingPreferences />} />

              {/* Appearance */}
              <Route path="/settings/appearance/theme" element={<Theme />} />
              <Route path="/settings/appearance/font" element={<FontSize />} />
              <Route path="/settings/appearance/layout" element={<LayoutPreferences />} />

              {/* Payments */}
              <Route path="/settings/payments/methods" element={<SavedPayments />} />
              <Route path="/settings/payments/history" element={<TransactionHistory />} />
              <Route path="/settings/payments/plans" element={<SubscriptionPlans />} />

              {/* Region */}
              <Route path="/settings/region/language" element={<Language />} />
              <Route path="/settings/region/country" element={<CountryRegion />} />
              <Route path="/settings/region/currency" element={<Currency />} />

              {/* Accessibility */}
              <Route path="/settings/accessibility/screen-reader" element={<ScreenReader />} />
              <Route path="/settings/accessibility/contrast" element={<HighContrast />} />
              <Route path="/settings/accessibility/text-scaling" element={<TextScaling />} />

              {/* Data & Storage */}
              <Route path="/settings/data/download" element={<DownloadData />} />
              <Route path="/settings/data/cache" element={<ClearCache />} />
              <Route path="/settings/data/storage" element={<ManageStorage />} />

              {/* Help & Support */}
              <Route path="/settings/help/faqs" element={<FAQs />} />
              <Route path="/settings/help/contact" element={<ContactSupport />} />
              <Route path="/settings/help/report" element={<ReportProblem />} />

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/settings/account/profile" />} />
            </Routes>
          </div>
        </main>

        <Chatbot />
      </div>
    </Router>
  );
}

export default App;
