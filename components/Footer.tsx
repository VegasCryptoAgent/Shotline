
import React from 'react';
import { Instagram, Twitter, Linkedin, ArrowUpRight } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="pt-32 pb-12 px-6 bg-zinc-950">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12 mb-24">
          <div>
            <h2 className="text-6xl md:text-8xl font-syne font-bold tracking-tighter mb-8">
              READY TO <br /> EVOLVE?
            </h2>
            <p className="text-zinc-500 max-w-sm">
              We're currently taking on new projects for Q3 2025. 
              Let's create something the world hasn't seen yet.
            </p>
          </div>
          <button className="group relative px-12 py-12 rounded-full border border-white/20 overflow-hidden transition-all duration-500 hover:border-white">
            <span className="relative z-10 flex items-center gap-2 text-2xl font-bold font-syne">
              GET IN TOUCH <ArrowUpRight />
            </span>
            <div className="absolute inset-0 bg-white scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />
            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-500">
              <span className="text-black text-2xl font-bold font-syne flex items-center gap-2">
                LET'S GO <ArrowUpRight />
              </span>
            </div>
          </button>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between gap-8 items-center">
          <div className="flex items-center gap-2 text-zinc-500">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-widest">Global Operations / Available</span>
          </div>

          <div className="flex gap-8">
            <a href="#" className="text-zinc-500 hover:text-white transition-colors"><Instagram size={20} /></a>
            <a href="#" className="text-zinc-500 hover:text-white transition-colors"><Twitter size={20} /></a>
            <a href="#" className="text-zinc-500 hover:text-white transition-colors"><Linkedin size={20} /></a>
          </div>

          <p className="text-xs text-zinc-700">
            &copy; 2025 SHOTLINE STUDIOS. ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
