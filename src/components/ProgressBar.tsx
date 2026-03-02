import { motion, useScroll, useSpring } from 'motion/react';

export function ProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-full max-w-md px-4 z-50 flex items-center gap-4">
      <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(255,255,255,0.3)]">
        <div className="w-3 h-3 bg-black rounded-sm rotate-45" />
      </div>
      <div className="h-1 flex-1 bg-white/20 rounded-full overflow-hidden">
        <motion.div 
          className="h-full bg-pink-500 origin-left shadow-[0_0_10px_rgba(236,72,153,0.8)]"
          style={{ scaleX }}
        />
      </div>
    </div>
  );
}
