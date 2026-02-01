
import React from 'react';
import { motion } from 'framer-motion';
import { Palette, TrendingUp, Zap } from 'lucide-react';

const features = [
  {
    title: "GORGEOUS DESIGN",
    description: "Visual excellence that stops the scroll. We craft aesthetic masterpieces tailored to your brand's unique soul.",
    icon: <Palette className="w-8 h-8 text-pink-500" />,
    gradient: "from-pink-500/20 to-transparent"
  },
  {
    title: "BUYER PSYCHOLOGY",
    description: "Every pixel is placed with intent. We use data-driven strategy to turn casual visitors into loyal customers.",
    icon: <TrendingUp className="w-8 h-8 text-teal-500" />,
    gradient: "from-teal-500/20 to-transparent"
  },
  {
    title: "ELITE PERFORMANCE",
    description: "Built for speed and scale. High-performance code ensures a seamless experience across every device.",
    icon: <Zap className="w-8 h-8 text-indigo-500" />,
    gradient: "from-indigo-500/20 to-transparent"
  }
];

const Features: React.FC = () => {
  return (
    <section className="py-32 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {features.map((f, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2 }}
            className={`relative group p-10 rounded-[2.5rem] bg-zinc-900/50 border border-white/5 backdrop-blur-xl overflow-hidden`}
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${f.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />
            <div className="relative z-10">
              <div className="mb-6 p-4 bg-white/5 rounded-2xl w-fit group-hover:scale-110 transition-transform duration-500">
                {f.icon}
              </div>
              <h3 className="text-2xl font-syne font-bold mb-4 tracking-tight">{f.title}</h3>
              <p className="text-zinc-500 leading-relaxed font-medium group-hover:text-zinc-300 transition-colors">
                {f.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Features;
