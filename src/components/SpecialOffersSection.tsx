import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Flame } from 'lucide-react';
import { MENU_ITEMS, SPECIAL_OFFERS } from '../data/restaurantData';
import { RESTAURANT_CONFIG } from '../config/restaurantConfig';
import { MenuItem } from '../types/restaurant';
import { MagneticButton } from './MagneticButton';

interface SpecialOffersSectionProps {
  onOrderOffer: (item: MenuItem) => void;
}

export function SpecialOffersSection({ onOrderOffer }: SpecialOffersSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  const handleSelectOffer = (linkedId: string) => {
    const matched = MENU_ITEMS.find((m) => m.id === linkedId);
    if (matched) {
      onOrderOffer(matched);
    }
  };

  return (
    <section
      id="offers"
      className="relative py-24 sm:py-32 bg-[#FFF0E5] dark:bg-[#15100F] border-t border-[#E9C78C]/45 dark:border-white/8 overflow-hidden transition-colors duration-500"
    >
      {/* Night Mode Burgundy-Fire Glow */}
      <div
        className="pointer-events-none hidden dark:block absolute top-1/3 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full blur-[160px] opacity-35"
        style={{
          background:
            'radial-gradient(circle, rgba(229,27,22,0.48) 0%, rgba(72,11,11,0.55) 45%, transparent 75%)',
        }}
        aria-hidden="true"
      />

      {/* White Mode Soft Peach Radial */}
      <div
        className="pointer-events-none dark:hidden absolute top-1/3 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full blur-[150px] opacity-80"
        style={{
          background:
            'radial-gradient(circle, rgba(255,225,207,0.95) 0%, rgba(255,249,245,0.6) 50%, transparent 78%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14">
          <div>
            <span className="text-xs sm:text-sm font-bold tracking-[0.22em] text-[#E51B16] dark:text-[#FFB52E]">
              SIGNATURE COLLECTION & OFFERS
            </span>
            <h2 className="mt-2 font-display text-[clamp(2.5rem,4.8vw,4.25rem)] font-extrabold leading-[0.95] tracking-tight text-[#171717] dark:text-white [text-wrap:balance] transition-colors duration-500">
              BIG FLAVOURS.{' '}
              <span className="bg-gradient-to-r from-[#E51B16] via-[#FF641F] to-[#C98E2B] dark:to-[#FFB52E] bg-clip-text text-transparent">
                BIGGER CRAVINGS.
              </span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#686868] dark:text-[#C8C8C8] max-w-md transition-colors duration-500">
            Our Signature Collection—oversized combos and sharing favourites ready for instant ordering.
          </p>
        </div>

        {/* Liquid Glass Promotional Banners */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
          {SPECIAL_OFFERS.map((offer, index) => {
            const isHeroBanner = index === 0;

            return (
              <motion.div
                key={offer.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className={`group relative rounded-3xl overflow-hidden liquid-glass liquid-shine ${
                  isHeroBanner ? 'lg:col-span-12' : 'lg:col-span-6'
                }`}
              >
                <div
                  className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full blur-[120px] opacity-30 dark:opacity-45 group-hover:opacity-65 transition-opacity duration-500"
                  style={{
                    background:
                      offer.accentTone === 'gold'
                        ? 'radial-gradient(circle, rgba(233,199,140,0.65) 0%, rgba(255,181,46,0.22) 45%, transparent 72%)'
                        : 'radial-gradient(circle, rgba(229,27,22,0.5) 0%, rgba(255,100,31,0.25) 48%, transparent 74%)',
                  }}
                  aria-hidden="true"
                />

                <div
                  className={`relative z-10 grid grid-cols-1 ${
                    isHeroBanner ? 'md:grid-cols-12' : 'sm:grid-cols-12'
                  } items-stretch`}
                >
                  {/* Copy Side */}
                  <div
                    className={`${
                      isHeroBanner ? 'md:col-span-7 p-8 sm:p-12' : 'sm:col-span-7 p-7 sm:p-9'
                    } flex flex-col justify-between gap-7`}
                  >
                    <div>
                      <motion.div
                        animate={prefersReducedMotion ? undefined : { y: [0, -3, 0] }}
                        transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                        className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-[#E51B16] via-[#FF641F] to-[#FFB52E] text-white text-[11px] font-extrabold tracking-wider shadow-[0_6px_20px_rgba(229,27,22,0.35)]"
                      >
                        <Flame className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{offer.label}</span>
                      </motion.div>

                      <h3
                        className={`mt-5 font-display font-extrabold tracking-tight text-[#171717] dark:text-white leading-[0.96] transition-colors duration-500 ${
                          isHeroBanner ? 'text-4xl sm:text-5xl' : 'text-2xl sm:text-3xl'
                        }`}
                      >
                        {offer.title}
                      </h3>

                      <p className="mt-3 text-sm sm:text-base text-[#686868] dark:text-[#C8C8C8] leading-relaxed max-w-lg transition-colors duration-500">
                        {offer.subtitle}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[#171717]/10 dark:border-white/10">
                      <div>
                        <span className="block text-xs text-[#686868] dark:text-[#C8C8C8]">
                          Combo Price
                        </span>
                        <span className="font-display text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-[#171717] to-[#E51B16] dark:from-white dark:to-[#FFB52E] bg-clip-text text-transparent tabular-nums">
                          {RESTAURANT_CONFIG.currency} {offer.displayPrice}
                        </span>
                      </div>

                      <MagneticButton
                        onClick={() => handleSelectOffer(offer.linkedMenuItemId)}
                        strength={0.2}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#171717] dark:bg-white text-white dark:text-[#080808] text-sm font-bold hover:bg-gradient-to-r hover:from-[#E51B16] hover:to-[#FF641F] hover:text-white transition-all whitespace-nowrap shadow-[0_8px_24px_rgba(0,0,0,0.22)]"
                      >
                        <span>Order Now</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </MagneticButton>
                    </div>
                  </div>

                  {/* Oversized Food Photography Side */}
                  <div
                    className={`${
                      isHeroBanner ? 'md:col-span-5 min-h-[280px]' : 'sm:col-span-5 min-h-[240px]'
                    } relative overflow-hidden bg-[#15100F]`}
                  >
                    <img
                      src={offer.image}
                      alt={offer.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-108"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#FFF9F5]/20 via-transparent to-transparent dark:from-[#15100F]/75"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
