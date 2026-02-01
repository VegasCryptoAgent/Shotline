
import React, { Suspense } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ThreeBackground from './components/ThreeBackground';
import GradientMesh from './components/GradientMesh';
import ExperienceSection from './components/ExperienceSection';
import AIConceptualizer from './components/AIConceptualizer';
import Features from './components/Features';
import Testimonials from './components/Testimonials';
import StickyCTA from './components/StickyCTA';
import Footer from './components/Footer';
import { motion } from 'framer-motion';

function App() {
  const marqueeWords = ['VISCERAL', 'AVANT-GARDE', 'UNCOMPROMISING', 'ELITE', 'INNOVATION', 'CRAFT'];

  return (
    <main className="relative bg-black min-h-screen text-white">
      {/* Background Layers */}
      <GradientMesh />
      <Suspense fallback={null}>
        <ThreeBackground />
      </Suspense>
      
      <Header />
      <StickyCTA />
      
      {/* Content Layers */}
      <div className="relative z-10">
        <Hero />
        
        {/* Infinite Scrolling Innovation Banner */}
        <div className="relative py-16 overflow-hidden border-y border-white/10 bg-black/40 backdrop-blur-2xl">
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 via-teal-500/10 to-indigo-500/10" />
          
          <div className="relative flex whitespace-nowrap">
            <motion.div 
              initial={{ x: 0 }}
              animate={{ x: "-50%" }}
              transition={{
                duration: 30,
                repeat: Infinity,
                ease: "linear"
              }}
              className="flex gap-16 items-center pr-16"
            >
              {[...marqueeWords, ...marqueeWords].map((word, idx) => (
                <div key={idx} className="flex items-center gap-16">
                  <span className={`text-4xl md:text-6xl font-black font-syne tracking-[0.2em] transition-colors duration-500 hover:text-teal-400 ${idx % 2 === 0 ? 'text-white' : 'text-indigo-500'}`}>
                    {word}
                  </span>
                  <div className="w-3 h-3 rounded-full bg-white/20" />
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Features Showcase */}
        <Features />

        <ExperienceSection />

        {/* Social Proof */}
        <Testimonials />
        
        <AIConceptualizer />

        {/* Featured Projects Grid */}
        <section className="py-48 px-6 max-w-7xl mx-auto">
          <div className="mb-24 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
             <h2 className="text-6xl md:text-8xl font-syne font-bold tracking-tighter">SELECTED<br/>MANIFESTOS</h2>
             <span className="text-zinc-500 text-sm font-bold uppercase tracking-[0.3em] pb-2">Exploration • 2025</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="group cursor-pointer">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[2.5rem] bg-zinc-900 mb-8 border border-white/5">
                  <img 
                    src={`https://picsum.photos/1600/1000?random=${i + 10}&grayscale`} 
                    alt={`Project ${i}`}
                    className="object-cover w-full h-full transition-transform duration-[1.5s] group-hover:scale-105 opacity-40 group-hover:opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-indigo-900/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  <div className="absolute top-8 left-8">
                    <span className="px-4 py-2 bg-black/50 backdrop-blur-md rounded-full text-[10px] font-bold tracking-widest uppercase border border-white/10">0{i}</span>
                  </div>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-3xl font-syne font-bold mb-2 group-hover:text-teal-400 transition-colors">VOYAGER-IX</h3>
                    <p className="text-zinc-500 uppercase text-[10px] font-bold tracking-[0.3em]">Hyper-reality / Metaverse</p>
                  </div>
                  <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg" className="rotate-45 group-hover:rotate-0 transition-transform">
                      <path d="M1 1H14M14 1V14M14 1L1 14" stroke="currentColor" strokeWidth="2" />
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <Footer />
      </div>
    </main>
  );
}

export default App;
