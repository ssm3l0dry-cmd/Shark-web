import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

const species = [
  {
    id: 1,
    name: 'Great White',
    scientific: 'Carcharodon carcharias',
    image: 'https://images.unsplash.com/photo-1560275619-4662e36fa65c?q=80&w=600&auto=format&fit=crop',
    className: 'lg:mt-0'
  },
  {
    id: 2,
    name: 'Hammerhead',
    scientific: 'Sphyrnidae',
    image: 'https://images.unsplash.com/photo-1631451095765-2c91616fc9e6?q=80&w=600&auto=format&fit=crop',
    className: 'lg:mt-12'
  },
  {
    id: 3,
    name: 'Tiger Shark',
    scientific: 'Galeocerdo cuvier',
    image: 'https://images.unsplash.com/photo-1606067533868-b86e02a0002c?q=80&w=600&auto=format&fit=crop',
    className: 'lg:mt-4'
  },
  {
    id: 4,
    name: 'Whale Shark',
    scientific: 'Rhincodon typus',
    image: 'https://images.unsplash.com/photo-1544550581-5f7ceaf7f992?q=80&w=600&auto=format&fit=crop',
    className: 'lg:mt-16'
  }
];

export function Species() {
  return (
    <section className="bg-[#05050a] rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-16 border border-white/5">
      <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-16">
        <div className="max-w-md">
          <div className="flex items-center gap-4 mb-4">
            <span className="text-xs text-slate-500 uppercase tracking-wider">Species</span>
            <div className="h-px bg-slate-800 flex-1" />
          </div>
          <h2 className="text-3xl md:text-4xl font-medium text-white uppercase tracking-wide leading-tight">
            Diversity that fits<br />every ocean
          </h2>
        </div>
        <p className="max-w-sm text-sm text-slate-400 leading-relaxed">
          From the massive filter-feeding Whale Shark to the agile and aggressive Mako, sharks have adapted to thrive in nearly every marine ecosystem on Earth.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {species.map((item, index) => (
          <motion.div 
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className={`group cursor-pointer ${item.className}`}
          >
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-slate-900 mb-4">
              <img 
                src={item.image} 
                alt={item.name}
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
            <div className="space-y-1 px-2">
              <h3 className="text-sm font-medium text-white">{item.name}</h3>
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span className="italic">{item.scientific}</span>
                <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-24 flex justify-center">
        <button className="flex items-center gap-3 text-sm text-slate-400 hover:text-white transition-colors group">
          <span className="opacity-50 group-hover:opacity-100 transition-opacity">(((</span>
          View more
          <ArrowUpRight className="w-4 h-4" />
          <span className="opacity-50 group-hover:opacity-100 transition-opacity">)))</span>
        </button>
      </div>
    </section>
  );
}
