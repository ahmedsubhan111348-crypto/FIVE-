import { ReactNode, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function TiltCard({ children, className = '', delay = 0 }: TiltCardProps) {
  const ref = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, hovered: false });

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || e.pointerType === 'touch' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width;
    const yPct = (e.clientY - rect.top) / rect.height;

    setTilt({
      rotateX: (0.5 - yPct) * 8,
      rotateY: (xPct - 0.5) * 9,
      glareX: xPct * 100,
      glareY: yPct * 100,
      hovered: true,
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, hovered: false });
  };

  return (
    <motion.article
      ref={ref}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        prefersReducedMotion
          ? undefined
          : {
              transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) translateY(${
                tilt.hovered ? -6 : 0
              }px)`,
              transition: tilt.hovered
                ? 'transform 0.14s ease-out, border-color 0.25s ease'
                : 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.25s ease',
              transformStyle: 'preserve-3d',
            }
      }
      className={`group relative liquid-glass-card liquid-shine ${className}`}
    >
      {/* Dynamic Cursor-Tracking Specular Glass Reflection */}
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
          style={{
            opacity: tilt.hovered ? 1 : 0,
            background: `radial-gradient(360px circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(245,213,138,0.14), rgba(255,255,255,0.04) 40%, transparent 70%)`,
          }}
        />
      )}
      {children}
    </motion.article>
  );
}
