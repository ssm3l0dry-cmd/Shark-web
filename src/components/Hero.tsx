import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

export function Hero() {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden rounded-[2rem] md:rounded-[2.5rem] bg-[#05050a] border border-blue-900/30 p-6 md:p-16 min-h-[80vh] flex flex-col"
    >
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-600/20 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 w-full flex flex-col md:flex-row justify-between items-start gap-8">
        <div className="max-w-2xl space-y-6">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl sm:text-6xl md:text-8xl font-bold tracking-tight text-white"
          >
            Apex of the <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">ocean</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-sm md:text-base text-slate-400 max-w-sm"
          >
            Evolutionary perfection combining unmatched senses, powerful hydrodynamics, and vital ecological importance.
          </motion.p>
        </div>
      </div>

      <div className="relative w-full flex-1 flex items-center justify-center mt-12 md:mt-0">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="relative w-full max-w-2xl h-[300px] sm:h-[400px] md:h-[500px]"
        >
          <img 
            src="https://images.unsplash.com/photo-1588167056840-13caf6e4562a?q=80&w=1200&auto=format&fit=crop" 
            alt="Shark"
            className="w-full h-full object-cover rounded-[2rem] md:rounded-[100px] shadow-[0_0_50px_rgba(37,99,235,0.2)]"
          />
        </motion.div>
        
        {/* Floating Stat Card */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8 }}
          className="absolute right-4 md:right-12 -bottom-6 md:bottom-24 bg-white/95 backdrop-blur text-black p-4 md:p-6 rounded-2xl md:rounded-3xl shadow-2xl max-w-[150px] md:max-w-[200px]"
        >
          <div className="text-3xl md:text-4xl font-bold mb-1 md:mb-2">450M</div>
          <div className="text-xs text-slate-600 leading-relaxed">Years of evolutionary refinement delivering perfect predators.</div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="absolute bottom-6 left-6 md:bottom-16 md:left-16 z-20"
      >
        <button className="group flex items-center gap-2 bg-white text-black px-6 py-3 rounded-full text-sm font-medium hover:bg-blue-50 transition-colors">
          Dive In
          <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </button>
      </motion.div>
    </motion.section>
  );
}
