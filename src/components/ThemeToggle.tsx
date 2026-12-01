import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Moon, Sun } from 'lucide-react';
import { ThemeMode } from '../hooks/useTheme';
import { MagneticButton } from './MagneticButton';

interface ThemeToggleProps {
  theme: ThemeMode;
  onToggle: () => void;
}

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const prefersReducedMotion = useReducedMotion();
  const isDark = theme === 'dark';

  return (
    <MagneticButton
      onClick={onToggle}
      strength={0.22}
      ariaLabel={isDark ? 'Switch to Luxury White Mode' : 'Switch to Premium Night Mode'}
      className="relative inline-flex items-center justify-center w-11 h-11 rounded-xl liquid-glass text-[#171717] dark:text-white hover:border-[#FF641F]/60 dark:hover:border-[#FFB52E]/60 transition-all shrink-0"
    >
      {/* Subtle Ambient Aura behind the icon */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-1 rounded-lg blur-md transition-opacity duration-500 ${
          isDark ? 'bg-[#FFB52E]/20 opacity-80' : 'bg-[#FF641F]/18 opacity-80'
        }`}
      />

      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          <motion.span
            key="moon"
            initial={prefersReducedMotion ? false : { opacity: 0, rotate: -70, scale: 0.6 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, rotate: 70, scale: 0.6 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex items-center justify-center text-[#FFB52E]"
          >
            <Moon className="w-[18px] h-[18px]" aria-hidden="true" />
          </motion.span>
        ) : (
          <motion.span
            key="sun"
            initial={prefersReducedMotion ? false : { opacity: 0, rotate: 70, scale: 0.6 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, rotate: -70, scale: 0.6 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex items-center justify-center text-[#E51B16]"
          >
            <Sun className="w-[18px] h-[18px]" aria-hidden="true" />
          </motion.span>
        )}
      </AnimatePresence>
    </MagneticButton>
  );
}
