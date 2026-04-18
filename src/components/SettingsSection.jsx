// src/components/SettingsSection.jsx
import React from 'react';
import { motion } from 'framer-motion';

const SettingsSection = ({ id, title, description, isHighlighted, children }) => {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5 }}
      className={`scroll-mt-24 p-8 mb-8 rounded-2xl bg-white outline-none transition-all duration-700 
        ${isHighlighted 
          ? 'border-blue-400 shadow-[0_0_0_4px_rgba(59,130,246,0.15)] ring-1 ring-blue-400 transform scale-[1.01]' 
          : 'border border-gray-100 shadow-sm'}`}
    >
      <div className="mb-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900 mb-2">{title}</h2>
        <p className="text-slate-500">{description}</p>
      </div>
      
      <div className="space-y-6">
        {children}
      </div>
    </motion.section>
  );
};

export default SettingsSection;
