import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Flame } from 'lucide-react';

interface LoadingScreenProps {
  isVisible: boolean;
}

export function LoadingScreen({ isVisible }: LoadingScreenProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: prefersReducedMotion ? 0.1 : 0.5, ease: [0.16, 1, 0.3, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FFF9F5] dark:bg-[#080808] transition-colors duration-300"
          aria-label="Loading Five Fast Food"
        >
          {/* Theme-Adaptive Ambient Halo */}
          <div
            className="pointer-events-none absolute w-80 h-80 rounded-full blur-3xl opacity-50"
            style={{
              background:
                'radial-gradient(circle, rgba(229,27,22,0.35) 0%, rgba(255,100,31,0.22) 45%, transparent 75%)',
            }}
          />

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col items-center gap-4 text-center px-6"
          >
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#E51B16] via-[#FF641F] to-[#FFB52E] flex items-center justify-center shadow-[0_0_36px_rgba(229,27,22,0.45)] border border-white/30">
              <Flame className="w-7 h-7 text-white" />
            </div>
            <div className="font-display text-4xl sm:text-5xl font-extrabold tracking-[0.14em] text-[#171717] dark:text-white">
              FIVE FAST FOOD
            </div>
            <div className="w-44 h-0.5 bg-[#171717]/10 dark:bg-white/10 overflow-hidden rounded-full">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: prefersReducedMotion ? 0.1 : 0.72, ease: [0.16, 1, 0.3, 1] }}
                className="h-full w-full bg-gradient-to-r from-[#E51B16] via-[#FF641F] to-[#E9C78C] dark:to-[#FFB52E]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
