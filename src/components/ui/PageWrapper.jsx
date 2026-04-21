// src/components/ui/PageWrapper.jsx
import React from 'react';
import { motion } from 'framer-motion';

const PageWrapper = ({ children, title, description }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
      className="max-w-3xl"
    >
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">{title}</h1>
        {description && <p className="text-slate-500 mt-2">{description}</p>}
      </div>
      <div className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm space-y-6">
        {children}
      </div>
    </motion.div>
  );
};

export default PageWrapper;
