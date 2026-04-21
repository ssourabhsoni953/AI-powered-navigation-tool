// src/components/Sidebar.jsx
import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { User, Shield, Bell, Palette, CreditCard, Globe, Accessibility, HardDrive, HelpCircle } from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();

  const categories = [
    {
      title: "Account",
      icon: User,
      links: [
        { name: "Profile Info", path: "/settings/account/profile" },
        { name: "Change Password", path: "/settings/account/password" },
        { name: "Delete Account", path: "/settings/account/delete" }
      ]
    },
    {
      title: "Privacy & Security",
      icon: Shield,
      links: [
        { name: "Two-Factor Auth", path: "/settings/privacy/two-factor" },
        { name: "Login Activity", path: "/settings/privacy/login-activity" },
        { name: "Blocked Users", path: "/settings/privacy/blocked" },
        { name: "Data Sharing", path: "/settings/privacy/data-sharing" }
      ]
    },
    {
      title: "Notifications",
      icon: Bell,
      links: [
        { name: "Email Notifications", path: "/settings/notifications/email" },
        { name: "Push Notifications", path: "/settings/notifications/push" },
        { name: "SMS Alerts", path: "/settings/notifications/sms" },
        { name: "Marketing", path: "/settings/notifications/marketing" }
      ]
    },
    {
      title: "Appearance",
      icon: Palette,
      links: [
        { name: "Theme", path: "/settings/appearance/theme" },
        { name: "Font Size", path: "/settings/appearance/font" },
        { name: "Layout", path: "/settings/appearance/layout" }
      ]
    },
    {
      title: "Payments & Billing",
      icon: CreditCard,
      links: [
        { name: "Saved Methods", path: "/settings/payments/methods" },
        { name: "History", path: "/settings/payments/history" },
        { name: "Subscription Plans", path: "/settings/payments/plans" }
      ]
    },
    {
      title: "Language & Region",
      icon: Globe,
      links: [
        { name: "Language", path: "/settings/region/language" },
        { name: "Country / Region", path: "/settings/region/country" },
        { name: "Currency", path: "/settings/region/currency" }
      ]
    },
    {
      title: "Accessibility",
      icon: Accessibility,
      links: [
        { name: "Screen Reader", path: "/settings/accessibility/screen-reader" },
        { name: "High Contrast", path: "/settings/accessibility/contrast" },
        { name: "Text Scaling", path: "/settings/accessibility/text-scaling" }
      ]
    },
    {
      title: "Data & Storage",
      icon: HardDrive,
      links: [
        { name: "Download Data", path: "/settings/data/download" },
        { name: "Clear Cache", path: "/settings/data/cache" },
        { name: "Manage Storage", path: "/settings/data/storage" }
      ]
    },
    {
      title: "Help & Support",
      icon: HelpCircle,
      links: [
        { name: "FAQs", path: "/settings/help/faqs" },
        { name: "Contact Support", path: "/settings/help/contact" },
        { name: "Report a Problem", path: "/settings/help/report" }
      ]
    }
  ];

  return (
    <aside className="w-72 fixed top-0 left-0 h-screen bg-white text-slate-800 border-r border-gray-200/60 flex flex-col z-10 custom-scrollbar overflow-hidden">
      <div className="p-6 pb-4 border-b border-gray-100 flex items-center gap-3 bg-white sticky top-0 z-20">
        <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center shadow-sm">
          <User className="w-5 h-5 text-white" />
        </div>
        <h1 className="text-xl font-bold tracking-tight text-slate-900">ConfigHub</h1>
      </div>
      
      <div className="overflow-y-auto flex-1 p-4 pb-20 custom-scrollbar">
        {categories.map((category, idx) => {
          const Icon = category.icon;
          // Check if any link in this category is active to expand it conceptually 
          // (for this design, all are just a flat list under a header)
          const isCategoryActive = category.links.some(l => location.pathname.includes(l.path));

          return (
            <div key={idx} className="mb-6">
              <h3 className={`flex items-center gap-2 px-3 mb-2 text-xs font-bold uppercase tracking-wider ${isCategoryActive ? 'text-blue-600' : 'text-slate-400'}`}>
                <Icon className="w-3.5 h-3.5" /> {category.title}
              </h3>
              <ul className="space-y-0.5">
                {category.links.map(link => (
                  <li key={link.path}>
                    <NavLink
                      to={link.path}
                      className={({ isActive }) => 
                        `block px-3 py-2 rounded-lg text-sm transition-all duration-200 ${
                          isActive 
                            ? 'bg-blue-50 text-blue-700 font-semibold' 
                            : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                        }`
                      }
                    >
                      {link.name}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>
    </aside>
  );
};

export default Sidebar;
