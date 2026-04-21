// src/components/Chatbot.jsx
import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, Send, X, MessageSquare, Mic, Sparkles } from "lucide-react";

const intentMap = [
  {
    keywords: [
      "delete account",
      "remove account",
      "deactivate",
      "close account",
      "terminate account",
      "erase account",
      "cancel account",
      "delete profile",
      "remove profile",
      "account deletion",
      "deactivate account",
      "suspend account",
      "end account",
      "wipe account",
      "permanently delete",
      "leave platform",
      "delete",
    ],
    route: "/settings/account/delete",
    label: "Delete Account",
  },
  {
    keywords: [
      "change password",
      "update password",
      "reset password",
      "password",
      "forgot password",
      "new password",
      "modify password",
      "edit password",
      "security code",
      "passcode",
      "password reset",
      "change passcode",
      "update passcode",
      "create new password",
      "password settings",
      "login password",
    ],
    route: "/settings/account/password",
    label: "Change Password",
  },
  {
    keywords: [
      "profile",
      "username",
      "name",
      "email",
      "bio",
      "edit profile",
      "about me",
      "personal info",
      "profile picture",
      "avatar",
      "display name",
      "contact info",
      "update profile",
      "change name",
      "change email",
      "edit bio",
      "user details",
      "account details",
      "public profile",
      "handle",
    ],
    route: "/settings/account/profile",
    label: "Profile Info",
  },
  {
    keywords: [
      "two factor",
      "2fa",
      "authenticator",
      "two-step verification",
      "mfa",
      "multi-factor authentication",
      "security key",
      "otp",
      "one time password",
      "authentication app",
      "auth app",
      "two step",
      "2 step",
      "extra security",
      "login verification",
      "google authenticator",
    ],
    route: "/settings/privacy/two-factor",
    label: "Two-Factor Auth",
  },
  {
    keywords: [
      "login activity",
      "recent logins",
      "devices",
      "active sessions",
      "logged in devices",
      "where am i logged in",
      "session history",
      "login history",
      "connected devices",
      "sign-in activity",
      "manage devices",
      "log out all devices",
      "suspicious login",
      "account access",
      "unrecognized device",
    ],
    route: "/settings/privacy/login-activity",
    label: "Login Activity",
  },
  {
    keywords: [
      "blocked",
      "block user",
      "unblock",
      "blocked accounts",
      "blacklist",
      "blocked list",
      "restrict user",
      "mute user",
      "banned users",
      "manage blocked",
      "who did i block",
      "hidden users",
      "block list",
      "stop seeing someone",
      "block account",
      "unblock account",
    ],
    route: "/settings/privacy/blocked",
    label: "Blocked Users",
  },
  {
    keywords: [
      "data sharing",
      "permissions",
      "privacy",
      "data collection",
      "third party apps",
      "app permissions",
      "privacy settings",
      "tracking",
      "data privacy",
      "share my data",
      "stop sharing data",
      "revoke access",
      "data access",
      "analytics sharing",
      "connected apps",
    ],
    route: "/settings/privacy/data-sharing",
    label: "Data Sharing",
  },
  {
    keywords: [
      "email notification",
      "email alerts",
      "emails",
      "inbox alerts",
      "stop emails",
      "unsubscribe",
      "email preferences",
      "newsletter",
      "email updates",
      "message alerts",
      "turn off emails",
      "email frequency",
      "email settings",
      "daily digest",
      "promotional emails",
    ],
    route: "/settings/notifications/email",
    label: "Email Notifications",
  },
  {
    keywords: [
      "push notification",
      "push alerts",
      "turn off notifications",
      "alerts",
      "mobile notifications",
      "phone alerts",
      "app notifications",
      "sound alerts",
      "vibration",
      "badge count",
      "lock screen notifications",
      "banners",
      "pop up alerts",
      "notification settings",
      "stop notifications",
    ],
    route: "/settings/notifications/push",
    label: "Push Notifications",
  },
  {
    keywords: [
      "sms",
      "text message",
      "text alerts",
      "phone notifications",
      "sms notifications",
      "texting",
      "mobile alerts",
      "sms settings",
      "stop texts",
      "turn off sms",
      "text updates",
      "sms preferences",
      "phone number alerts",
      "message notifications",
      "otp via sms",
    ],
    route: "/settings/notifications/sms",
    label: "SMS Alerts",
  },
  {
    keywords: [
      "marketing",
      "promotions",
      "offers",
      "ads",
      "advertisements",
      "deals",
      "discounts",
      "sales",
      "marketing emails",
      "promo codes",
      "personalized ads",
      "targeted ads",
      "marketing communications",
      "special offers",
      "campaigns",
      "promotional messages",
    ],
    route: "/settings/notifications/marketing",
    label: "Marketing Preferences",
  },
  {
    keywords: [
      "dark mode",
      "light mode",
      "theme",
      "appearance",
      "color scheme",
      "night mode",
      "dark theme",
      "light theme",
      "visuals",
      "interface",
      "system default",
      "background color",
      "display mode",
      "app colors",
      "look and feel",
      "ui theme",
    ],
    route: "/settings/appearance/theme",
    label: "Theme Settings",
  },
  {
    keywords: [
      "font size",
      "text size",
      "font",
      "typography",
      "make text bigger",
      "make text smaller",
      "large text",
      "small text",
      "readability",
      "text appearance",
      "font style",
      "letter size",
      "reading size",
      "adjust text",
      "zoom text",
      "enlarge font",
    ],
    route: "/settings/appearance/font",
    label: "Font Size",
  },
  {
    keywords: [
      "layout",
      "display",
      "view",
      "grid",
      "list view",
      "compact view",
      "cozy view",
      "comfortable view",
      "interface layout",
      "screen layout",
      "dashboard layout",
      "page structure",
      "arrange items",
      "view options",
      "display settings",
      "density",
    ],
    route: "/settings/appearance/layout",
    label: "Layout Preferences",
  },
  {
    keywords: [
      "payment",
      "credit card",
      "debit card",
      "saved card",
      "billing",
      "payment methods",
      "add card",
      "remove card",
      "update card",
      "bank account",
      "paypal",
      "apple pay",
      "google pay",
      "wallet",
      "card details",
      "manage payments",
      "checkout options",
    ],
    route: "/settings/payments/methods",
    label: "Saved Payments",
  },
  {
    keywords: [
      "transaction",
      "history",
      "invoices",
      "receipts",
      "billing history",
      "past purchases",
      "orders",
      "purchases",
      "payments made",
      "account statement",
      "billing statements",
      "charge history",
      "expense history",
      "order history",
      "payment records",
    ],
    route: "/settings/payments/history",
    label: "Transaction History",
  },
  {
    keywords: [
      "subscription",
      "plan",
      "upgrade",
      "premium",
      "membership",
      "billing cycle",
      "cancel subscription",
      "renew",
      "downgrade",
      "pricing",
      "tiers",
      "pro plan",
      "subscription details",
      "manage plan",
      "active subscription",
      "change plan",
      "subscribe",
    ],
    route: "/settings/payments/plans",
    label: "Subscription Plans",
  },
  {
    keywords: [
      "language",
      "english",
      "hindi",
      "spanish",
      "change language",
      "translate",
      "app language",
      "locale",
      "localization",
      "preferred language",
      "display language",
      "idioma",
      "choose language",
      "language preferences",
      "dialect",
      "multilingual",
    ],
    route: "/settings/region/language",
    label: "Language Settings",
  },
  {
    keywords: [
      "country",
      "region",
      "location",
      "timezone",
      "time zone",
      "geography",
      "national",
      "state",
      "change country",
      "update region",
      "local settings",
      "territory",
      "area",
      "current location",
      "residence",
      "country code",
    ],
    route: "/settings/region/country",
    label: "Country / Region",
  },
  {
    keywords: [
      "currency",
      "rupees",
      "dollar",
      "euro",
      "money",
      "exchange rate",
      "change currency",
      "pricing currency",
      "local currency",
      "pounds",
      "yen",
      "billing currency",
      "display currency",
      "fiat",
      "currency format",
      "money display",
    ],
    route: "/settings/region/currency",
    label: "Currency Settings",
  },
  {
    keywords: [
      "screen reader",
      "accessibility",
      "voiceover",
      "talkback",
      "text to speech",
      "tts",
      "audio descriptions",
      "spoken feedback",
      "read aloud",
      "visually impaired",
      "blind",
      "voice reading",
      "screen narration",
      "accessibility voice",
      "dictation",
    ],
    route: "/settings/accessibility/screen-reader",
    label: "Screen Reader",
  },
  {
    keywords: [
      "contrast",
      "high contrast",
      "color contrast",
      "accessibility colors",
      "visibility",
      "visual impairment",
      "color blind",
      "invert colors",
      "sharpness",
      "color difference",
      "better visibility",
      "distinct colors",
      "contrast ratio",
      "display contrast",
      "visual accessibility",
    ],
    route: "/settings/accessibility/contrast",
    label: "High Contrast",
  },
  {
    keywords: [
      "text scaling",
      "zoom",
      "target size",
      "magnify",
      "magnifier",
      "enlarge screen",
      "zoom in",
      "zoom out",
      "screen scaling",
      "display size",
      "element size",
      "touch targets",
      "button size",
      "ui scaling",
      "pinch to zoom",
    ],
    route: "/settings/accessibility/text-scaling",
    label: "Text Scaling",
  },
  {
    keywords: [
      "download data",
      "export data",
      "my data",
      "export",
      "backup",
      "save data",
      "download profile",
      "data archive",
      "request data",
      "takeout",
      "get my data",
      "copy of data",
      "personal data export",
      "download history",
      "data copy",
      "account backup",
    ],
    route: "/settings/data/download",
    label: "Download Data",
  },
  {
    keywords: [
      "clear cache",
      "delete cache",
      "cache",
      "free up space",
      "temporary files",
      "clear storage",
      "app data",
      "wipe cache",
      "reset app",
      "clear history",
      "browsing data",
      "local storage",
      "memory",
      "speed up app",
      "clean app",
      "refresh app",
    ],
    route: "/settings/data/cache",
    label: "Clear Cache",
  },
  {
    keywords: [
      "storage",
      "space",
      "files",
      "memory",
      "disk space",
      "storage usage",
      "free up space",
      "manage space",
      "file size",
      "capacity",
      "data usage",
      "app size",
      "cloud storage",
      "local files",
      "media storage",
      "documents",
    ],
    route: "/settings/data/storage",
    label: "Manage Storage",
  },
  {
    keywords: [
      "faq",
      "help",
      "questions",
      "how to",
      "frequently asked questions",
      "help center",
      "support docs",
      "knowledge base",
      "tutorials",
      "guides",
      "troubleshooting",
      "answers",
      "help articles",
      "documentation",
      "instructions",
      "learn more",
    ],
    route: "/settings/help/faqs",
    label: "FAQs",
  },
  {
    keywords: [
      "contact support",
      "support",
      "talk to human",
      "customer service",
      "help desk",
      "chat with us",
      "email support",
      "call support",
      "live chat",
      "customer care",
      "get help",
      "contact us",
      "open a ticket",
      "support team",
      "assistance",
      "agent",
    ],
    route: "/settings/help/contact",
    label: "Contact Support",
  },
  {
    keywords: [
      "report",
      "problem",
      "bug",
      "issue",
      "feedback",
      "glitch",
      "error",
      "crash",
      "something is broken",
      "report user",
      "report bug",
      "file a bug",
      "submit feedback",
      "technical issue",
      "app crashed",
      "not working",
      "submit ticket",
    ],
    route: "/settings/help/report",
    label: "Report a Problem",
  },
];

const Chatbot = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: 'Hi! 👋 I am your AI navigator. Tell me what setting you are looking for (e.g. "change currency to rupees" or "dark mode").',
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, isOpen]);

  const handleSend = (e) => {
    e?.preventDefault();
    if (!input.trim() || isTyping) return;

    const userQuery = input.trim();
    setMessages((prev) => [...prev, { sender: "user", text: userQuery }]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      const lowerCaseInput = userQuery.toLowerCase();
      let matchedIntent = null;

      // Smart matching logic over the 30 routes
      for (const intent of intentMap) {
        if (
          intent.keywords.some((keyword) => lowerCaseInput.includes(keyword))
        ) {
          matchedIntent = intent;
          break;
        }
      }

      if (matchedIntent) {
        // Navigate to the matched route!
        navigate(matchedIntent.route);
        setMessages((prev) => [
          ...prev,
          {
            sender: "bot",
            text: `Found it! ✨ I've opened the **${matchedIntent.label}** page for you.`,
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            sender: "bot",
            text: "I couldn't find a setting for that. Try asking about passwords, notifications, dark mode, or currency.",
          },
        ]);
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
                  <h3 className="font-semibold flex items-center gap-1 text-sm">
                    Navigation Bot{" "}
                    <Sparkles className="w-3.5 h-3.5 text-blue-200" />
                  </h3>
                  <p className="text-[11px] text-blue-100 opacity-90 mt-0.5">
                    I can take you exactly where you need
                  </p>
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
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-[13px] shadow-sm leading-relaxed ${
                      msg.sender === "user"
                        ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-br-sm"
                        : "bg-white border border-gray-100 text-slate-800 rounded-bl-sm"
                    }`}
                  >
                    {/* Simple markdown parsing for bold text */}
                    {msg.text.split("**").map((part, i) =>
                      i % 2 === 1 ? (
                        <strong
                          key={i}
                          className="font-semibold text-blue-700 bg-blue-50 px-1 rounded"
                        >
                          {part}
                        </strong>
                      ) : (
                        part
                      ),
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
                    <motion.div
                      animate={{ y: [0, -5, 0] }}
                      transition={{ repeat: Infinity, duration: 0.8, delay: 0 }}
                      className="w-2 h-2 bg-indigo-300 rounded-full"
                    />
                    <motion.div
                      animate={{ y: [0, -5, 0] }}
                      transition={{
                        repeat: Infinity,
                        duration: 0.8,
                        delay: 0.15,
                      }}
                      className="w-2 h-2 bg-indigo-300 rounded-full"
                    />
                    <motion.div
                      animate={{ y: [0, -5, 0] }}
                      transition={{
                        repeat: Infinity,
                        duration: 0.8,
                        delay: 0.3,
                      }}
                      className="w-2 h-2 bg-indigo-300 rounded-full"
                    />
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <form
              onSubmit={handleSend}
              className="p-3 bg-white border-t border-gray-100 flex items-center gap-2"
            >
              <button
                title="Voice input coming soon"
                type="button"
                className="p-2 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
              >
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
