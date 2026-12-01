import { motion, useReducedMotion } from 'motion/react';
import { HERO_SPREAD_IMAGE, RESTAURANT_HIGHLIGHTS, WHY_CHOOSE_PILLARS } from '../data/restaurantData';

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative py-24 sm:py-32 bg-[#FFF9F5] dark:bg-[#15100F] border-t border-[#E9C78C]/35 dark:border-white/8 overflow-hidden transition-colors duration-500"
    >
      {/* Adaptive Ambient Glow */}
      <div
        className="pointer-events-none absolute top-1/2 -left-36 w-[480px] h-[480px] rounded-full blur-[150px] opacity-40 dark:opacity-35"
        style={{
          background:
            'radial-gradient(circle, rgba(255,225,207,0.9) 0%, rgba(255,100,31,0.22) 48%, transparent 72%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Column: Campaign Photography & Highlights Strip */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -26 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative flex flex-col gap-5"
          >
            <div className="relative flex-1 min-h-[320px] rounded-3xl overflow-hidden liquid-glass-card liquid-shine group">
              <img
                src={HERO_SPREAD_IMAGE}
                alt="Five Fast Food gourmet spread with Zinger burger, seasoned fries, and grilled paratha wrap"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/85 via-[#080808]/20 to-transparent" />
              <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-bold tracking-[0.2em] text-[#FFB52E]">
                    CULINARY CAMPAIGN
                  </p>
                  <p className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                    CRAFTED IN SMALL BATCHES
                  </p>
                </div>
              </div>
            </div>

            {/* 4-Column Restaurant Highlights Glass Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {RESTAURANT_HIGHLIGHTS.map((item) => (
                <div
                  key={item.label}
                  className="p-4 rounded-2xl liquid-glass-card text-center sm:text-left"
                >
                  <div className="font-display text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-[#E51B16] to-[#FF641F] dark:from-[#FFB52E] dark:to-[#FF641F] bg-clip-text text-transparent tabular-nums">
                    {item.metric}
                  </div>
                  <div className="mt-1 text-xs text-[#686868] dark:text-[#C8C8C8] leading-snug transition-colors duration-500">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Brand Story & Why Choose Five Fast Food */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: 26 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <span className="text-xs sm:text-sm font-bold tracking-[0.22em] text-[#E51B16] dark:text-[#FFB52E] mb-3">
              ABOUT OUR BRAND
            </span>

            <h2 className="font-display text-[clamp(2.5rem,4.6vw,4rem)] font-extrabold leading-[0.95] tracking-tight text-[#171717] dark:text-white [text-wrap:balance] transition-colors duration-500">
              MORE THAN JUST{' '}
              <span className="bg-gradient-to-r from-[#E51B16] via-[#FF641F] to-[#C98E2B] dark:to-[#FFB52E] bg-clip-text text-transparent">
                FAST FOOD.
              </span>
            </h2>

            <p className="mt-5 text-base sm:text-lg text-[#686868] dark:text-[#C8C8C8] leading-relaxed max-w-xl transition-colors duration-500">
              At Five Fast Food, we believe great food creates unforgettable moments. From delicious
              burgers to mouthwatering parathas and loaded fries, every bite is made to satisfy your
              cravings.
            </p>

            {/* Why Choose Five Fast Food — 4 Editorial Glass Pillars */}
            <div className="mt-9 pt-8 border-t border-[#171717]/10 dark:border-white/10">
              <p className="text-xs font-bold tracking-[0.2em] text-[#E51B16] dark:text-[#E9C78C] uppercase mb-5">
                Why Choose Five Fast Food
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {WHY_CHOOSE_PILLARS.map((pillar) => (
                  <div
                    key={pillar.number}
                    className="p-4 rounded-2xl liquid-glass-card hover:border-[#FF641F]/50 dark:hover:border-[#FFB52E]/40 transition-colors"
                  >
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-display text-lg font-extrabold text-[#E51B16] dark:text-[#FF641F] tabular-nums">
                        {pillar.number}.
                      </span>
                      <h3 className="text-sm sm:text-base font-semibold text-[#171717] dark:text-white transition-colors duration-500">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#686868] dark:text-[#C8C8C8] leading-relaxed transition-colors duration-500">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
