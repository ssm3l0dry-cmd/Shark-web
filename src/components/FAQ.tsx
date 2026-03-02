import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: "01 Do sharks have bones?",
    answer: "No, sharks do not have bones. They are elasmobranchs, which means their skeleton is made entirely of cartilage—the same flexible tissue found in human ears and noses. This makes them lighter and more flexible in the water."
  },
  {
    question: "02 Do they need to keep moving to survive?",
    answer: "Some do, some don't. Obligate ram ventilators, like Great Whites, must keep moving to force water over their gills. However, many species, like Nurse Sharks, use buccal pumping to actively draw water over their gills while resting on the ocean floor."
  },
  {
    question: "03 Are sharks really dangerous to humans?",
    answer: "Shark attacks are exceedingly rare. You are more likely to be struck by lightning than bitten by a shark. Humans are not part of their natural diet, and most incidents are cases of mistaken identity in murky waters."
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(2);

  return (
    <section className="py-12 md:py-24 max-w-3xl mx-auto">
      <h2 className="text-2xl md:text-3xl font-medium text-white text-center mb-12">Frequently Asked Questions</h2>
      
      <div className="space-y-4">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div 
              key={index}
              className={`rounded-2xl overflow-hidden transition-colors duration-300 ${isOpen ? 'bg-[#0a1128] border border-blue-900/30' : 'bg-[#05050a] border border-white/5 hover:border-white/10'}`}
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left"
              >
                <span className="text-sm font-medium text-white">{faq.question}</span>
                <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
              </button>
              
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6 text-sm text-slate-400 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
