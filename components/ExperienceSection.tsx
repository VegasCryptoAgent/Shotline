
import React from 'react';
import { motion } from 'framer-motion';

const ExperienceSection: React.FC = () => {
  const marqueeContent = "INNOVATION • ELEGANCE • PERFORMANCE • IMMERSION • ";

  return (
    <section className="py-32 relative overflow-hidden bg-transparent">
      <div className="max-w-7xl mx-auto px-6 mb-24 relative z-10">
        <h2 className="text-5xl md:text-7xl font-bold font-syne mb-8">OUR PHILOSOPHY</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <p className="text-xl text-zinc-400 leading-relaxed">
            We don't just "design" websites. We orchestrate digital symphonies where every pixel, 
            transition, and interaction serves a larger narrative. Your brand deserves more than 
            a template; it deserves an experience that leaves users breathless.
          </p>
          <div className="aspect-square bg-gradient-to-br from-indigo-900/40 to-black/20 border border-white/10 rounded-3xl flex items-center justify-center relative group overflow-hidden">
             <div className="absolute inset-0 bg-[url('https://picsum.photos/800/800')] bg-cover bg-center opacity-30 group-hover:opacity-60 transition-opacity duration-700" />
             <div className="z-10 text-center">
                <span className="text-8xl font-black font-syne text-white/10 group-hover:text-white/20 transition-colors">CRAFT</span>
             </div>
          </div>
        </div>
      </div>

      {/* Infinite Scrolling Large Background Text */}
      <div className="flex whitespace-nowrap pointer-events-none select-none overflow-hidden py-10 opacity-20">
        <motion.div 
          initial={{ x: 0 }}
          animate={{ x: "-50%" }}
          transition={{
            duration: 40,
            repeat: Infinity,
            ease: "linear"
          }}
          className="flex gap-12 pr-12"
        >
          {[1, 2, 3, 4].map((i) => (
            <span key={i} className={`text-[12rem] font-black font-syne leading-none ${i % 2 === 0 ? 'text-teal-500' : 'text-indigo-500'}`}>
              {marqueeContent}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ExperienceSection;
