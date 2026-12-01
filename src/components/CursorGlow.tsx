import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react';

/**
 * Subtle cursor-following ambient warm glow for desktop pointer devices.
 * Automatically disabled on touch viewports and reduced-motion preferences.
 */
export function CursorGlow() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);

  const cursorX = useMotionValue(-400);
  const cursorY = useMotionValue(-400);

  const springX = useSpring(cursorX, { stiffness: 180, damping: 28, mass: 0.4 });
  const springY = useSpring(cursorY, { stiffness: 180, damping: 28, mass: 0.4 });

  useEffect(() => {
    if (prefersReducedMotion) return;
    const media = window.matchMedia('(pointer: fine)');
    if (!media.matches) return;

    setEnabled(true);

    const handleMove = (e: PointerEvent) => {
      cursorX.set(e.clientX - 220);
      cursorY.set(e.clientY - 220);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, [prefersReducedMotion, cursorX, cursorY]);

  if (!enabled || prefersReducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: springX,
        y: springY,
        background:
          'radial-gradient(circle, rgba(255,100,31,0.11) 0%, rgba(229,27,22,0.06) 42%, transparent 72%)',
      }}
      className="pointer-events-none fixed top-0 left-0 z-[5] w-[440px] h-[440px] rounded-full blur-2xl"
    />
  );
}
