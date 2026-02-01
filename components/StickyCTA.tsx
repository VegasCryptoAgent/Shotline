
import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare } from 'lucide-react';

const StickyCTA: React.FC = () => {
  return (
    <motion.div 
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 2, duration: 0.8 }}
      className="fixed bottom-10 right-10 z-[60] hidden md:block"
    >
      <button className="group flex items-center gap-4 bg-white text-black pl-6 pr-3 py-3 rounded-full font-bold shadow-2xl hover:scale-105 transition-all">
        <span className="text-sm tracking-widest uppercase">Start Your Evolution</span>
        <div className="bg-black text-white p-3 rounded-full group-hover:rotate-12 transition-transform">
          <MessageSquare size={20} />
        </div>
      </button>
    </motion.div>
  );
};

export default StickyCTA;
