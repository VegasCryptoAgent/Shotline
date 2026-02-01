
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Loader2, Send } from 'lucide-react';
import { generateSiteConcept } from '../services/geminiService';
import { ProjectConcept } from '../types';

const AIConceptualizer: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [concept, setConcept] = useState<ProjectConcept | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt || loading) return;

    setLoading(true);
    try {
      const result = await generateSiteConcept(prompt);
      setConcept(result);
    } catch (error) {
      console.error("AI Generation failed", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-32 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Sparkles className="text-teal-400" />
          <span className="text-sm font-bold tracking-[0.3em] uppercase text-zinc-500">
            Powered by Gemini
          </span>
        </div>
        <h2 className="text-4xl md:text-6xl font-syne font-bold mb-6">SHOTLINE CO-PILOT</h2>
        <p className="text-zinc-400 max-w-xl mx-auto">
          Describe your vision in one sentence, and our AI will dream up the aesthetic foundation for your next digital masterpiece.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl flex flex-col justify-center">
          <form onSubmit={handleGenerate} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-zinc-500 mb-2 uppercase tracking-wider">
                What are we building?
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g. A cyberpunk-themed portfolio for a concept artist..."
                className="w-full h-32 bg-black/40 border border-white/10 rounded-2xl p-4 text-white placeholder-zinc-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all resize-none"
              />
            </div>
            <button
              type="submit"
              disabled={loading || !prompt}
              className="w-full py-4 bg-gradient-to-r from-indigo-500 to-teal-500 text-white font-bold rounded-2xl flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-[0_0_30px_-5px_rgba(79,70,229,0.5)] transition-all"
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin" /> Conceptualizing...
                </>
              ) : (
                <>
                  <Send size={18} /> Dream Up Concept
                </>
              )}
            </button>
          </form>
        </div>

        <div className="relative min-h-[400px]">
          <AnimatePresence mode="wait">
            {!concept && !loading && (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 flex flex-col items-center justify-center text-zinc-600 border-2 border-dashed border-white/5 rounded-3xl"
              >
                <Sparkles size={48} className="mb-4 opacity-20" />
                <p>Waiting for your spark of genius</p>
              </motion.div>
            )}

            {loading && (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 flex flex-col items-center justify-center space-y-4"
              >
                <div className="w-16 h-1 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-indigo-500"
                    animate={{ x: [-64, 64] }}
                    transition={{ repeat: Infinity, duration: 1, ease: "easeInOut" }}
                  />
                </div>
                <p className="text-zinc-500 animate-pulse">Scanning the multiverse for inspiration...</p>
              </motion.div>
            )}

            {concept && !loading && (
              <motion.div
                key="concept"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="bg-zinc-900 border border-white/10 p-8 rounded-3xl shadow-2xl h-full flex flex-col"
              >
                <div className="mb-6">
                  <span className="text-xs font-bold text-teal-400 uppercase tracking-widest">{concept.vibe}</span>
                  <h3 className="text-3xl font-syne font-bold mt-1 uppercase italic">{concept.name}</h3>
                </div>
                
                <p className="text-zinc-400 text-lg italic leading-relaxed mb-8">
                  "{concept.description}"
                </p>

                <div className="mt-auto">
                  <p className="text-xs text-zinc-500 font-bold uppercase mb-4 tracking-tighter">Recommended Palette</p>
                  <div className="flex h-16 rounded-xl overflow-hidden shadow-lg">
                    {concept.palette.map((color, idx) => (
                      <div
                        key={idx}
                        className="flex-1 group relative flex items-center justify-center"
                        style={{ backgroundColor: color }}
                      >
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity text-[10px] font-bold text-white mix-blend-difference">
                          {color}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default AIConceptualizer;
