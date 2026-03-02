import { motion } from 'motion/react';

export function Stats() {
  return (
    <section className="bg-[#05050a] rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-16 border border-white/5">
      <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-20">
        <div className="max-w-xs">
          <div className="flex items-center gap-4 mb-4">
            <span className="text-xs text-slate-500 uppercase tracking-wider">About Them</span>
            <div className="h-px bg-slate-800 flex-1" />
          </div>
          <h2 className="text-3xl font-medium text-white uppercase tracking-wide">
            FOR OCEAN<br />BALANCE.
          </h2>
        </div>
        <p className="max-w-xl text-sm text-slate-400 leading-relaxed">
          We believe that understanding sharks is essential to preserving our oceans. As apex predators, they maintain the delicate balance of marine ecosystems. That's why we collaborate with marine biologists and conservationists to share the truth about these magnificent creatures — powerful in nature, refined in evolution, and vital to our planet's future.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 divide-y md:divide-y-0 md:divide-x divide-slate-800">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="py-8 md:py-0 md:pr-12"
        >
          <div className="text-5xl md:text-7xl font-medium text-white mb-4">400+</div>
          <div className="text-sm text-slate-400">Known species of sharks currently swimming in our oceans.</div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="py-8 md:py-0 md:px-12"
        >
          <div className="text-5xl md:text-7xl font-medium text-white mb-4">30K+</div>
          <div className="text-sm text-slate-400">Teeth a single shark can lose and regrow over its lifetime.</div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="py-8 md:py-0 md:pl-12"
        >
          <div className="text-5xl md:text-7xl font-medium text-white mb-4">45<span className="text-3xl">mph</span></div>
          <div className="text-sm text-slate-400">Top speed of the Shortfin Mako, the fastest shark in the world.</div>
        </motion.div>
      </div>
    </section>
  );
}
