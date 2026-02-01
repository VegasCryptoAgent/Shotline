
import React from 'react';
import { Menu, Globe } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 w-full z-50 p-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between backdrop-blur-md bg-black/10 border border-white/5 rounded-full px-8 py-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
            <div className="w-4 h-4 bg-black rounded-full" />
          </div>
          <span className="font-syne font-bold text-xl tracking-tighter">SHOTLINE</span>
        </div>

        <nav className="hidden md:flex items-center gap-10">
          {['Portfolio', 'Approach', 'Labs', 'Contact'].map((item) => (
            <a 
              key={item} 
              href="#" 
              className="text-sm font-medium text-zinc-400 hover:text-white transition-colors"
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <Globe size={20} className="text-zinc-400" />
          </button>
          <button className="p-2 hover:bg-white/10 rounded-full transition-colors md:hidden">
            <Menu size={20} className="text-white" />
          </button>
          <button className="hidden md:block px-6 py-2 bg-white/5 border border-white/20 rounded-full text-sm font-medium hover:bg-white/10 transition-all">
            Let's Talk
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
