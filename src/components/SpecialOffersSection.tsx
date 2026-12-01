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
      className="relative py-24 sm:py-32 bg-[#080808] border-t border-white/8 overflow-hidden"
    >
      {/* Rich Red-Orange & Golden Ambient Lighting */}
      <div
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full blur-[160px] opacity-30"
        style={{
          background:
            'radial-gradient(circle, rgba(229,27,22,0.5) 0%, rgba(255,100,31,0.3) 45%, transparent 75%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14">
          <div>
            <span className="text-xs sm:text-sm font-bold tracking-[0.22em] text-[#FFB52E]">
              SIGNATURE COLLECTION & OFFERS
            </span>
            <h2 className="mt-2 font-display text-[clamp(2.5rem,4.8vw,4.25rem)] font-extrabold leading-[0.95] tracking-tight text-white [text-wrap:balance]">
              BIG FLAVOURS.{' '}
              <span className="bg-gradient-to-r from-[#E51B16] via-[#FF641F] to-[#F5D58A] bg-clip-text text-transparent">
                BIGGER CRAVINGS.
              </span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-zinc-400 max-w-md">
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
                {/* Layered Burgundy-to-Amber Internal Glow */}
                <div
                  className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full blur-[120px] opacity-40 group-hover:opacity-65 transition-opacity duration-500"
                  style={{
                    background:
                      offer.accentTone === 'gold'
                        ? 'radial-gradient(circle, rgba(245,213,138,0.5) 0%, rgba(255,181,46,0.22) 45%, transparent 72%)'
                        : 'radial-gradient(circle, rgba(229,27,22,0.6) 0%, rgba(255,100,31,0.3) 48%, transparent 74%)',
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
                        className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-[#E51B16] via-[#FF641F] to-[#FFB52E] text-white text-[11px] font-extrabold tracking-wider shadow-[0_6px_20px_rgba(229,27,22,0.45)]"
                      >
                        <Flame className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{offer.label}</span>
                      </motion.div>

                      <h3
                        className={`mt-5 font-display font-extrabold tracking-tight text-white leading-[0.96] ${
                          isHeroBanner ? 'text-4xl sm:text-5xl' : 'text-2xl sm:text-3xl'
                        }`}
                      >
                        {offer.title}
                      </h3>

                      <p className="mt-3 text-sm sm:text-base text-zinc-300 leading-relaxed max-w-lg">
                        {offer.subtitle}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-white/10">
                      <div>
                        <span className="block text-xs text-zinc-400">Combo Price</span>
                        <span className="font-display text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-white to-[#F5D58A] bg-clip-text text-transparent tabular-nums">
                          {RESTAURANT_CONFIG.currency} {offer.displayPrice}
                        </span>
                      </div>

                      <MagneticButton
                        onClick={() => handleSelectOffer(offer.linkedMenuItemId)}
                        strength={0.2}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-[#080808] text-sm font-bold hover:bg-gradient-to-r hover:from-[#FF641F] hover:to-[#FFB52E] hover:text-white transition-all whitespace-nowrap shadow-[0_8px_24px_rgba(0,0,0,0.45)]"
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
                    } relative overflow-hidden bg-[#0a0808]`}
                  >
                    <img
                      src={offer.image}
                      alt={offer.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-108"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#140909]/80 via-transparent to-transparent"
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
