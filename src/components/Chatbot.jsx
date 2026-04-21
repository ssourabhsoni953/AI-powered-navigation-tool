// src/components/Chatbot.jsx
import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Send, X, MessageSquare, Mic, Sparkles } from 'lucide-react';

const intentMap = [
  { keywords: ["delete account", "remove account", "deactivate"], route: "/settings/account/delete", label: "Delete Account" },
  { keywords: ["change password", "update password", "reset password", "password"], route: "/settings/account/password", label: "Change Password" },
  { keywords: ["profile", "username", "name", "email", "bio"], route: "/settings/account/profile", label: "Profile Info" },
  { keywords: ["two factor", "2fa", "authenticator"], route: "/settings/privacy/two-factor", label: "Two-Factor Auth" },
  { keywords: ["login activity", "recent logins", "devices"], route: "/settings/privacy/login-activity", label: "Login Activity" },
  { keywords: ["blocked", "block user"], route: "/settings/privacy/blocked", label: "Blocked Users" },
  { keywords: ["data sharing", "permissions", "privacy"], route: "/settings/privacy/data-sharing", label: "Data Sharing" },
  { keywords: ["email notification", "email alerts", "emails"], route: "/settings/notifications/email", label: "Email Notifications" },
  { keywords: ["push notification", "push alerts", "turn off notifications", "alerts"], route: "/settings/notifications/push", label: "Push Notifications" },
  { keywords: ["sms", "text message"], route: "/settings/notifications/sms", label: "SMS Alerts" },
  { keywords: ["marketing", "promotions", "offers"], route: "/settings/notifications/marketing", label: "Marketing Preferences" },
  { keywords: ["dark mode", "light mode", "theme", "appearance"], route: "/settings/appearance/theme", label: "Theme Settings" },
  { keywords: ["font size", "text size", "font"], route: "/settings/appearance/font", label: "Font Size" },
  { keywords: ["layout", "display"], route: "/settings/appearance/layout", label: "Layout Preferences" },
  { keywords: ["payment", "credit card", "debit card", "saved card"], route: "/settings/payments/methods", label: "Saved Payments" },
  { keywords: ["transaction", "history", "invoices"], route: "/settings/payments/history", label: "Transaction History" },
  { keywords: ["subscription", "plan", "upgrade", "premium"], route: "/settings/payments/plans", label: "Subscription Plans" },
  { keywords: ["language", "english", "hindi", "spanish"], route: "/settings/region/language", label: "Language Settings" },
  { keywords: ["country", "region"], route: "/settings/region/country", label: "Country / Region" },
  { keywords: ["currency", "rupees", "dollar", "euro", "money"], route: "/settings/region/currency", label: "Currency Settings" },
  { keywords: ["screen reader", "accessibility"], route: "/settings/accessibility/screen-reader", label: "Screen Reader" },
  { keywords: ["contrast", "high contrast", "color contrast"], route: "/settings/accessibility/contrast", label: "High Contrast" },
  { keywords: ["text scaling", "zoom", "target size"], route: "/settings/accessibility/text-scaling", label: "Text Scaling" },
  { keywords: ["download data", "export data", "my data", "export"], route: "/settings/data/download", label: "Download Data" },
  { keywords: ["clear cache", "delete cache", "cache"], route: "/settings/data/cache", label: "Clear Cache" },
  { keywords: ["storage", "space", "files"], route: "/settings/data/storage", label: "Manage Storage" },
  { keywords: ["faq", "help", "questions", "how to"], route: "/settings/help/faqs", label: "FAQs" },
  { keywords: ["contact support", "support", "talk to human", "customer service"], route: "/settings/help/contact", label: "Contact Support" },
  { keywords: ["report", "problem", "bug", "issue"], route: "/settings/help/report", label: "Report a Problem" },
];

const Chatbot = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Hi! 👋 I am your AI navigator. Tell me what setting you are looking for (e.g. "change currency to rupees" or "dark mode").' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, isOpen]);

  const handleSend = (e) => {
    e?.preventDefault();
    if (!input.trim() || isTyping) return;
    
    const userQuery = input.trim();
    setMessages(prev => [...prev, { sender: 'user', text: userQuery }]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      const lowerCaseInput = userQuery.toLowerCase();
      let matchedIntent = null;

      // Smart matching logic over the 30 routes
      for (const intent of intentMap) {
        if (intent.keywords.some(keyword => lowerCaseInput.includes(keyword))) {
          matchedIntent = intent;
          break;
        }
      }

      if (matchedIntent) {
        // Navigate to the matched route!
        navigate(matchedIntent.route);
        setMessages(prev => [...prev, { 
          sender: 'bot', 
          text: `Found it! ✨ I've opened the **${matchedIntent.label}** page for you.` 
        }]);
      } else {
        setMessages(prev => [...prev, { 
          sender: 'bot', 
          text: "I couldn't find a setting for that. Try asking about passwords, notifications, dark mode, or currency." 
        }]);
      }
    }, 800); // Fast snappy response
  };

  return (
    <>
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-full shadow-lg shadow-blue-500/30 flex items-center justify-center z-50 transition-all cursor-pointer"
          >
            <MessageSquare className="w-6 h-6" />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="fixed bottom-6 right-6 w-[360px] h-[550px] bg-white rounded-2xl shadow-2xl border border-gray-200/60 overflow-hidden flex flex-col z-50"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-4 text-white flex items-center justify-between shadow-md relative z-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm shadow-inner">
                  <Bot className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold flex items-center gap-1 text-sm">Navigation Bot <Sparkles className="w-3.5 h-3.5 text-blue-200" /></h3>
                  <p className="text-[11px] text-blue-100 opacity-90 mt-0.5">I can take you exactly where you need</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/20 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 bg-slate-50/80 space-y-4 custom-scrollbar">
              {messages.map((msg, idx) => (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={idx} 
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-[13px] shadow-sm leading-relaxed ${
                    msg.sender === 'user' 
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-br-sm' 
                      : 'bg-white border border-gray-100 text-slate-800 rounded-bl-sm'
                  }`}>
                    {/* Simple markdown parsing for bold text */}
                    {msg.text.split('**').map((part, i) => 
                      i % 2 === 1 ? <strong key={i} className="font-semibold text-blue-700 bg-blue-50 px-1 rounded">{part}</strong> : part
                    )}
                  </div>
                </motion.div>
              ))}
              
              {isTyping && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="bg-white border border-gray-100 rounded-2xl rounded-bl-sm px-4 py-3 flex gap-1 items-center shadow-sm">
                    <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay: 0 }} className="w-2 h-2 bg-indigo-300 rounded-full" />
                    <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay: 0.15 }} className="w-2 h-2 bg-indigo-300 rounded-full" />
                    <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay: 0.3 }} className="w-2 h-2 bg-indigo-300 rounded-full" />
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <form onSubmit={handleSend} className="p-3 bg-white border-t border-gray-100 flex items-center gap-2">
              <button title="Voice input coming soon" type="button" className="p-2 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer">
                <Mic className="w-5 h-5" />
              </button>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Where to?"
                className="flex-1 bg-slate-100 rounded-full px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500/20 text-slate-700 placeholder:text-slate-400 border border-transparent focus:border-blue-500/30 focus:bg-white transition-all shadow-inner"
              />
              <button 
                type="submit"
                disabled={!input.trim() || isTyping}
                className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center disabled:opacity-50 disabled:bg-slate-300 hover:bg-blue-700 transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4 ml-0.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;
