import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { ArrowDownRight, Flame, ShoppingBag } from 'lucide-react';
import { HERO_ANTIGRAVITY_BURGER } from '../data/restaurantData';
import { MagneticButton } from './MagneticButton';

interface HeroSectionProps {
  onExploreMenu: () => void;
  onOrderNow: () => void;
}

const ANTI_GRAVITY_PARTICLES = [
  { left: '8%', top: '24%', size: 5, delay: '0s', color: '#FFB52E' },
  { left: '19%', top: '76%', size: 4, delay: '1.2s', color: '#FF641F' },
  { left: '42%', top: '16%', size: 3, delay: '0.6s', color: '#F5D58A' },
  { left: '54%', top: '82%', size: 5, delay: '2.1s', color: '#E51B16' },
  { left: '78%', top: '18%', size: 4, delay: '1.6s', color: '#FFB52E' },
  { left: '91%', top: '66%', size: 5, delay: '0.9s', color: '#FF641F' },
];

export function HeroSection({ onExploreMenu, onOrderNow }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [imgError, setImgError] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const burgerY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const orbitOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.2]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 16, y: ny * 14 });
  };

  const resetPointer = () => setTilt({ x: 0, y: 0 });

  return (
    <section
      id="home"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      className="relative min-h-screen flex items-center pt-28 pb-16 sm:pt-32 sm:pb-20 overflow-hidden bg-[#080808]"
    >
      {/* Layer 1: Deep Burgundy, Fire Red & Amber Gold Liquid Ambient Lighting */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.1, ease: 'easeOut' }}
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <div
          className="absolute -top-32 left-1/4 w-[680px] h-[680px] rounded-full blur-[150px] opacity-50 animate-fire-pulse"
          style={{
            background:
              'radial-gradient(circle, rgba(229,27,22,0.45) 0%, rgba(72,11,11,0.55) 42%, transparent 74%)',
          }}
        />
        <div
          className="absolute bottom-[-12%] right-[6%] w-[580px] h-[580px] rounded-full blur-[140px] opacity-40 animate-fire-pulse"
          style={{
            background:
              'radial-gradient(circle, rgba(255,100,31,0.42) 0%, rgba(255,181,46,0.22) 44%, transparent 74%)',
            animationDelay: '2.4s',
          }}
        />
      </motion.div>

      {/* Weightless Floating Ember Particles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {ANTI_GRAVITY_PARTICLES.map((p, idx) => (
          <span
            key={idx}
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              backgroundColor: p.color,
              boxShadow: `0 0 14px ${p.color}`,
              animationDelay: p.delay,
            }}
            className="absolute rounded-full animate-ember-float"
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-7xl w-full px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Staggered Brand & Headline Sequence */}
          <motion.div
            style={prefersReducedMotion ? undefined : { y: textY }}
            className="lg:col-span-6 flex flex-col items-start text-left"
          >
            {/* Step 2: Brand Name Reveal */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2.5 mb-5"
            >
              <Flame className="w-4 h-4 text-[#FFB52E]" aria-hidden="true" />
              <span className="text-xs sm:text-sm font-bold tracking-[0.26em] bg-gradient-to-r from-[#F5D58A] via-[#FFB52E] to-[#FF641F] bg-clip-text text-transparent">
                FIVE FAST FOOD
              </span>
            </motion.div>

            {/* Step 3: Cinematic Headline */}
            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[clamp(3.35rem,6.9vw,6.15rem)] font-extrabold leading-[0.91] tracking-tight text-white [text-wrap:balance]"
            >
              CRAVINGS{' '}
              <span className="bg-gradient-to-r from-[#E51B16] via-[#FF641F] to-[#F5D58A] bg-clip-text text-transparent">
                DESERVE
              </span>{' '}
              THE BEST.
            </motion.h1>

            {/* Supporting Brand Copy */}
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 text-lg sm:text-xl font-medium text-[#F5D58A]/95 tracking-wide"
            >
              Bold Flavours. Fresh Moments. Unforgettable Taste.
            </motion.p>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.44, ease: [0.16, 1, 0.3, 1] }}
              className="mt-3 max-w-lg text-sm sm:text-base text-zinc-400 leading-relaxed"
            >
              Elevated fast-food craft—crunchy hand-breaded Zinger fillets, flame-seared Chapli
              patties, flaky Kabab Parathas, and molten cheddar Loaded Fries.
            </motion.p>

            {/* Step 5: Magnetic Liquid Glass CTA Buttons */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.56, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                onClick={onExploreMenu}
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-gradient-to-r from-[#E51B16] via-[#FF641F] to-[#E51B16] text-white text-sm sm:text-base font-bold tracking-wide shadow-[inset_0_1px_0_rgba(255,255,255,0.32),0_12px_36px_rgba(229,27,22,0.5)] hover:shadow-[0_14px_44px_rgba(255,100,31,0.65)] transition-shadow whitespace-nowrap"
              >
                <span>EXPLORE OUR MENU</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </MagneticButton>

              <MagneticButton
                onClick={onOrderNow}
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl liquid-glass text-white text-sm sm:text-base font-semibold tracking-wide hover:border-[#FFB52E]/50 transition-colors whitespace-nowrap"
              >
                <ShoppingBag className="w-4 h-4 text-[#FFB52E]" aria-hidden="true" />
                <span>ORDER NOW</span>
              </MagneticButton>
            </motion.div>

            {/* Unboxed Luxury Metadata Line */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.68 }}
              className="mt-10 pt-6 border-t border-white/10 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-zinc-400"
            >
              <span>9 Crafted Combos & Sharing Boxes</span>
              <span aria-hidden="true" className="text-zinc-600">·</span>
              <span>From Rs. 500</span>
              <span aria-hidden="true" className="text-zinc-600">·</span>
              <span className="text-[#F5D58A]">Instant WhatsApp Ordering</span>
            </motion.div>
          </motion.div>

          {/* Right Column: Step 4 — Anti-Gravity 3D Exploded Burger Showcase */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
            style={prefersReducedMotion ? undefined : { y: burgerY }}
            className="lg:col-span-6 relative flex items-center justify-center"
          >
            {/* Subtle Orbital Rings behind the floating burger */}
            <motion.div
              style={prefersReducedMotion ? undefined : { opacity: orbitOpacity }}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              <div className="w-[84%] aspect-square rounded-full border border-[#FFB52E]/15 animate-slow-orbit" />
              <div className="absolute w-[66%] aspect-square rounded-full border border-[#E51B16]/20" />
              <div
                className="absolute w-[72%] aspect-square rounded-full blur-3xl opacity-40"
                style={{
                  background:
                    'radial-gradient(circle, rgba(255,100,31,0.45) 0%, rgba(72,11,11,0.5) 50%, transparent 75%)',
                }}
              />
            </motion.div>

            {/* 3D Tilt & Anti-Gravity Levitating Burger Container */}
            <motion.div
              animate={prefersReducedMotion ? undefined : { y: [0, -14, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              style={
                prefersReducedMotion
                  ? undefined
                  : {
                      transform: `perspective(1200px) rotateY(${tilt.x * 0.65}deg) rotateX(${
                        -tilt.y * 0.65
                      }deg)`,
                      transition: 'transform 0.2s ease-out',
                    }
              }
              className="relative z-10 w-full max-w-[540px] aspect-square flex items-center justify-center"
            >
              {!imgError ? (
                <div className="relative w-full h-full rounded-full overflow-hidden">
                  <img
                    src={HERO_ANTIGRAVITY_BURGER}
                    alt="Exploded anti-gravity Five Fast Food crispy Zinger burger with melting cheddar and floating fries"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-contain scale-105 mix-blend-lighten drop-shadow-[0_32px_60px_rgba(229,27,22,0.35)]"
                  />
                  {/* Radial edge vignette so dark studio edges dissolve seamlessly into #080808 */}
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'radial-gradient(circle, transparent 54%, rgba(8,8,8,0.85) 82%, #080808 98%)',
                    }}
                    aria-hidden="true"
                  />
                </div>
              ) : (
                <div className="w-4/5 aspect-square rounded-3xl liquid-glass flex flex-col items-center justify-center p-8 text-center">
                  <Flame className="w-12 h-12 text-[#FFB52E] mb-3" />
                  <p className="font-display text-3xl font-bold text-white">FIVE FAST FOOD</p>
                  <p className="text-sm text-zinc-400 mt-1">Cravings Deserve The Best</p>
                </div>
              )}
            </motion.div>

            {/* Floating Liquid Glass Card 1 (Top Right — Zinger Best Seller) */}
            <motion.div
              animate={prefersReducedMotion ? undefined : { y: [0, -10, 0] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
              style={
                prefersReducedMotion
                  ? undefined
                  : {
                      transform: `translate3d(${tilt.x * 1.35}px, ${tilt.y * 1.35}px, 40px)`,
                    }
              }
              className="hidden sm:flex items-center gap-3.5 absolute top-4 right-0 xl:-right-4 z-20 p-2.5 pr-5 rounded-2xl liquid-glass liquid-shine"
            >
              <img
                src="/src/assets/images/menu_zinger_burger_combo_1796128678192.jpg"
                alt="Zinger Burger Combo"
                referrerPolicy="no-referrer"
                className="w-12 h-12 rounded-xl object-cover shrink-0 border border-white/15"
              />
              <div>
                <p className="text-[10px] font-extrabold tracking-[0.16em] text-[#FFB52E]">
                  BEST SELLER
                </p>
                <p className="text-sm font-semibold text-white whitespace-nowrap">Zinger + Fries + Drink</p>
                <p className="text-xs font-bold text-[#F5D58A] tabular-nums">Rs. 500</p>
              </div>
            </motion.div>

            {/* Floating Liquid Glass Card 2 (Bottom Left — Five Special) */}
            <motion.div
              animate={prefersReducedMotion ? undefined : { y: [0, 10, 0] }}
              transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut', delay: 0.9 }}
              style={
                prefersReducedMotion
                  ? undefined
                  : {
                      transform: `translate3d(${-tilt.x * 1.15}px, ${-tilt.y * 1.15}px, 32px)`,
                    }
              }
              className="hidden sm:flex items-center gap-3.5 absolute bottom-6 left-0 xl:-left-4 z-20 p-2.5 pr-5 rounded-2xl liquid-glass liquid-shine"
            >
              <img
                src="/src/assets/images/menu_five_special_combo_1796128677998.jpg"
                alt="Five Special Burger Combo"
                referrerPolicy="no-referrer"
                className="w-12 h-12 rounded-xl object-cover shrink-0 border border-white/15"
              />
              <div>
                <p className="text-[10px] font-extrabold tracking-[0.16em] text-[#FF641F]">
                  OUR SPECIAL
                </p>
                <p className="text-sm font-semibold text-white whitespace-nowrap">Five Special Combo</p>
                <p className="text-xs font-bold text-[#F5D58A] tabular-nums">Rs. 600</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
