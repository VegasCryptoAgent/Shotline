
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    name: "SARAH JENKINS",
    role: "CEO, LUMINA DIGITAL",
    text: "Shotline didn't just redesign our site; they revolutionized our sales funnel. Our conversion rate jumped by 40% in the first month.",
    image: "https://picsum.photos/100/100?random=101"
  },
  {
    name: "MARCUS CHENG",
    role: "FOUNDER, NEXUS LABS",
    text: "The aesthetic is mind-blowing. Our clients often tell us our website is the most beautiful they've ever navigated.",
    image: "https://picsum.photos/100/100?random=102"
  },
  {
    name: "ELENA RODRIGUEZ",
    role: "CREATIVE DIRECTOR, VOYAGE",
    text: "True artists. They turned our vague vision into a visceral digital experience that actually drives results.",
    image: "https://picsum.photos/100/100?random=103"
  }
];

const Testimonials: React.FC = () => {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-48 px-6 bg-black/40 relative overflow-hidden">
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="mb-12 flex justify-center">
          <Quote size={60} className="text-white/10" />
        </div>

        <div className="min-h-[300px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.1, y: -20 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-8"
            >
              <p className="text-3xl md:text-5xl font-syne font-bold leading-tight italic">
                "{testimonials[index].text}"
              </p>
              <div className="flex items-center justify-center gap-4">
                <img src={testimonials[index].image} alt="" className="w-12 h-12 rounded-full border border-white/20" />
                <div className="text-left">
                  <h4 className="font-bold tracking-widest text-sm">{testimonials[index].name}</h4>
                  <p className="text-xs text-zinc-500 uppercase tracking-wider">{testimonials[index].role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-16 flex justify-center gap-6">
          <button onClick={prev} className="p-4 rounded-full border border-white/10 hover:bg-white/10 transition-all">
            <ChevronLeft size={24} />
          </button>
          <button onClick={next} className="p-4 rounded-full border border-white/10 hover:bg-white/10 transition-all">
            <ChevronRight size={24} />
          </button>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-indigo-500/5 blur-[120px] rounded-full -z-10" />
    </section>
  );
};

export default Testimonials;
