import { motion } from 'motion/react';
import { ArrowUpRight, ArrowLeft, ArrowRight } from 'lucide-react';

export function Features() {
  return (
    <section className="bg-[#0a1128] rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-16 border border-blue-900/30 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/10 blur-[100px] rounded-full pointer-events-none" />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        <div className="space-y-8">
          <p className="text-sm text-blue-200/70 max-w-md leading-relaxed">
            From electroreception to dermal denticles, their biology is designed to let them sense a heartbeat from miles away and glide silently through the depths.
          </p>
          
          <h2 className="text-4xl md:text-5xl font-medium text-white leading-tight">
            Powered by Instinct.<br />
            Refined by Evolution.
          </h2>
          
          <button className="group flex items-center gap-2 bg-white text-black px-6 py-3 rounded-full text-sm font-medium hover:bg-blue-50 transition-colors w-fit">
            Discover anatomy
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

        <div className="relative h-auto sm:h-[400px] flex flex-col sm:flex-row items-center justify-center lg:justify-end gap-4 sm:gap-4 mt-8 lg:mt-0">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full sm:w-48 h-64 sm:h-72 rounded-3xl overflow-hidden relative z-10 sm:mt-12 shadow-2xl shadow-black/50"
          >
            <img 
              src="https://images.unsplash.com/photo-1516681100942-77d8e7f9dd97?q=80&w=600&auto=format&fit=crop" 
              alt="Shark Skin"
              className="w-full h-full object-cover"
            />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="w-full sm:w-64 h-64 sm:h-80 rounded-3xl overflow-hidden relative shadow-2xl shadow-black/50 sm:-ml-8"
          >
            <img 
              src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=600&auto=format&fit=crop" 
              alt="Shark Eye"
              className="w-full h-full object-cover"
            />
          </motion.div>

          <div className="absolute -bottom-4 sm:bottom-0 right-0 flex gap-2 z-20">
            <button className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors backdrop-blur-sm">
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors backdrop-blur-sm">
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
