import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="glass-footer py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-slate-400 text-sm">
            © 2025 <span className="gradient-text font-medium">Avinash Singh</span> - Video Editor & Content Creator
          </p>
          <p className="text-slate-500 text-xs mt-2">
            Crafted with passion for cinematic storytelling
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
