
import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  const letters = Array.from("SHOTLINE");

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.3,
      },
    },
  };

  const letterVariants = {
    hidden: { 
      opacity: 0, 
      y: 80, 
      rotateX: 90,
      scale: 0.8
    },
    visible: { 
      opacity: 1, 
      y: 0, 
      rotateX: 0,
      scale: 1,
      transition: {
        duration: 1.2,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center px-6 overflow-hidden">
      <div className="w-full max-w-7xl mx-auto flex flex-col items-center justify-center z-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-8"
        >
          <span className="inline-block px-4 py-1 rounded-full border border-white/20 bg-black/40 backdrop-blur-md text-xs font-bold tracking-[0.4em] uppercase text-zinc-300">
            CONVERSION-FIRST DESIGN • 2025
          </span>
        </motion.div>

        <div className="relative flex items-center justify-center w-full mb-6">
          <motion.h1
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-center w-full text-[clamp(3.5rem,15vw,14rem)] font-black font-syne tracking-[-0.05em] leading-none select-none chrome-text flex justify-center overflow-visible cursor-default"
          >
            {letters.map((char, index) => (
              <motion.span
                key={index}
                variants={letterVariants}
                className="inline-block"
                style={{ transformOrigin: "center bottom" }}
              >
                {char}
              </motion.span>
            ))}
          </motion.h1>
          <div className="absolute inset-0 bg-white/5 blur-[120px] rounded-full scale-75 -z-10" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="text-center mb-12 max-w-3xl"
        >
          <h2 className="text-3xl md:text-5xl font-syne font-bold mb-6 leading-tight">
            We turn <span className="text-indigo-400">Viewers</span> into <span className="text-teal-400">Buyers</span>.
          </h2>
          <p className="text-xl text-zinc-400 leading-relaxed font-medium">
            We build gorgeous, beautiful websites that don't just look pretty—they actually convert.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <button className="group relative px-10 py-5 bg-white text-black font-extrabold rounded-full hover:scale-105 transition-all duration-300 shadow-[0_0_40px_-5px_rgba(255,255,255,0.4)] uppercase tracking-widest text-sm flex items-center gap-3">
            Start Converting <ArrowRight size={18} />
          </button>
          <button className="px-10 py-5 border border-white/20 backdrop-blur-xl rounded-full hover:bg-white/10 transition-all duration-300 uppercase tracking-widest text-sm font-bold text-zinc-300">
            View Showcase
          </button>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 opacity-20 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] font-bold tracking-[0.5em] uppercase text-white">Scroll</span>
        <ChevronDown size={24} />
      </motion.div>
    </section>
  );
};

export default Hero;
