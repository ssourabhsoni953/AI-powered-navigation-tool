// src/pages/help/ContactSupport.jsx
import React from 'react';
import PageWrapper from '../../components/ui/PageWrapper';
import { Mail, MessageCircle, Phone } from 'lucide-react';

const ContactSupport = () => {
  return (
    <PageWrapper title="Contact Support" description="Reach out to our customer service team.">
      <div className="grid gap-4 md:grid-cols-3">
        <div className="border border-gray-100 rounded-xl p-6 text-center hover:border-blue-300 hover:shadow-sm transition cursor-pointer">
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <MessageCircle className="w-6 h-6" />
          </div>
          <h4 className="font-medium text-slate-900 mb-1">Live Chat</h4>
          <p className="text-xs text-slate-500 mb-4">Available 24/7</p>
          <button className="text-sm text-blue-600 font-medium">Start Chat</button>
        </div>

        <div className="border border-gray-100 rounded-xl p-6 text-center hover:border-blue-300 hover:shadow-sm transition cursor-pointer">
          <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Mail className="w-6 h-6" />
          </div>
          <h4 className="font-medium text-slate-900 mb-1">Email Us</h4>
          <p className="text-xs text-slate-500 mb-4">Response within 24h</p>
          <button className="text-sm text-emerald-600 font-medium">Send Email</button>
        </div>

        <div className="border border-gray-100 rounded-xl p-6 text-center hover:border-blue-300 hover:shadow-sm transition cursor-pointer">
          <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Phone className="w-6 h-6" />
          </div>
          <h4 className="font-medium text-slate-900 mb-1">Call Support</h4>
          <p className="text-xs text-slate-500 mb-4">Mon-Fri, 9am-5pm EST</p>
          <button className="text-sm text-purple-600 font-medium">View Numbers</button>
        </div>
      </div>
    </PageWrapper>
  );
};

export default ContactSupport;
