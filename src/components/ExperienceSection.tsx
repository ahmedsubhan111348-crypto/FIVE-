import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ChevronDown, Plus, Quote, Star } from 'lucide-react';
import { FAQS, MENU_ITEMS, TESTIMONIALS } from '../data/restaurantData';
import { RESTAURANT_CONFIG } from '../config/restaurantConfig';
import { MenuItem } from '../types/restaurant';

interface ExperienceSectionProps {
  onQuickAdd: (item: MenuItem) => void;
}

export function ExperienceSection({ onQuickAdd }: ExperienceSectionProps) {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0].id);
  const prefersReducedMotion = useReducedMotion();

  const signatureCollection = MENU_ITEMS.filter((item) => item.badge !== undefined);

  return (
    <section className="relative py-24 sm:py-32 bg-white dark:bg-[#080808] border-t border-[#E9C78C]/35 dark:border-white/8 overflow-hidden transition-colors duration-500">
      <div
        className="pointer-events-none hidden dark:block absolute bottom-1/4 right-0 w-[440px] h-[440px] rounded-full blur-[160px] opacity-25"
        style={{ background: 'radial-gradient(circle, rgba(72,11,11,0.8) 0%, transparent 72%)' }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 space-y-24">
        {/* Our Signature Collection Quick-Add Glass Strip */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs sm:text-sm font-bold tracking-[0.22em] text-[#E51B16] dark:text-[#FFB52E]">
                OUR SIGNATURE COLLECTION
              </span>
              <h2 className="mt-2 font-display text-[clamp(2.2rem,4vw,3.4rem)] font-extrabold leading-none text-[#171717] dark:text-white transition-colors duration-500">
                MOST REQUESTED CLASSICS
              </h2>
            </div>
            <p className="text-sm text-[#686868] dark:text-[#C8C8C8] transition-colors duration-500">
              One-tap add for our three flagship crowd favorites.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {signatureCollection.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-4 p-4 rounded-2xl liquid-glass-card liquid-shine hover:border-[#FF641F]/50 dark:hover:border-[#FFB52E]/45 transition-colors"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-16 h-16 rounded-xl object-cover shrink-0 border border-[#E9C78C]/40 dark:border-white/10"
                  />
                  <div className="min-w-0">
                    <span className="text-[10px] font-extrabold tracking-[0.16em] text-[#E51B16] dark:text-[#FFB52E]">
                      {item.badge}
                    </span>
                    <h3 className="text-sm sm:text-base font-semibold text-[#171717] dark:text-white truncate transition-colors duration-500">
                      {item.name}
                    </h3>
                    <p className="text-sm font-bold text-[#FF641F] dark:text-[#E9C78C] tabular-nums mt-0.5">
                      {RESTAURANT_CONFIG.currency} {item.price}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onQuickAdd(item)}
                  aria-label={`Add ${item.name} to cart`}
                  className="w-10 h-10 rounded-xl bg-[#FFF0E5] dark:bg-white/[0.08] border border-[#E9C78C]/60 dark:border-white/15 flex items-center justify-center text-[#171717] dark:text-white hover:bg-gradient-to-r hover:from-[#E51B16] hover:to-[#FF641F] hover:text-white hover:border-transparent transition-all shrink-0 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Customer Testimonials */}
        <div>
          <div className="mb-10">
            <span className="text-xs sm:text-sm font-bold tracking-[0.22em] text-[#E51B16] dark:text-[#FFB52E]">
              VERIFIED CRAVINGS
            </span>
            <h2 className="mt-2 font-display text-[clamp(2.2rem,4vw,3.4rem)] font-extrabold leading-none text-[#171717] dark:text-white transition-colors duration-500">
              GUEST STORIES
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, idx) => (
              <motion.blockquote
                key={t.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="flex flex-col justify-between p-7 rounded-3xl liquid-glass-card"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <div className="flex items-center gap-1 text-[#FF641F] dark:text-[#FFB52E]" aria-label="5 out of 5 stars">
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <Star key={starIdx} className="w-4 h-4 fill-current" aria-hidden="true" />
                      ))}
                    </div>
                    <Quote className="w-5 h-5 text-[#E9C78C] dark:text-white/15" aria-hidden="true" />
                  </div>

                  <p className="text-sm sm:text-base text-[#171717]/90 dark:text-[#C8C8C8] leading-relaxed transition-colors duration-500">
                    “{t.quote}”
                  </p>
                </div>

                <footer className="mt-6 pt-4 border-t border-[#171717]/10 dark:border-white/10">
                  <div className="text-sm font-semibold text-[#171717] dark:text-white transition-colors duration-500">
                    {t.customerName}
                  </div>
                  <div className="text-xs text-[#686868] dark:text-[#C8C8C8]/80 mt-0.5 flex flex-wrap items-center gap-1.5">
                    <span>{t.context}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#E51B16] dark:text-[#FFB52E] font-medium">
                      {t.orderedItem}
                    </span>
                  </div>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>

        {/* Frequently Asked Questions */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4">
            <span className="text-xs sm:text-sm font-bold tracking-[0.22em] text-[#E51B16] dark:text-[#FFB52E]">
              NEED TO KNOW
            </span>
            <h2 className="mt-2 font-display text-[clamp(2.2rem,4vw,3.4rem)] font-extrabold leading-[0.98] text-[#171717] dark:text-white [text-wrap:balance] transition-colors duration-500">
              FREQUENTLY ASKED QUESTIONS
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#686868] dark:text-[#C8C8C8] leading-relaxed transition-colors duration-500">
              Quick answers on combos, sharing packs, spice customization, and direct WhatsApp ordering.
            </p>
          </div>

          <div className="lg:col-span-8 space-y-3">
            {FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="rounded-2xl liquid-glass-card overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-black/[0.02] dark:hover:bg-white/[0.03] transition-colors cursor-pointer"
                  >
                    <span className="text-base sm:text-lg font-semibold text-[#171717] dark:text-white transition-colors duration-500">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#E51B16] dark:text-[#FFB52E] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-5 pt-1 text-sm sm:text-base text-[#686868] dark:text-[#C8C8C8] leading-relaxed border-t border-[#171717]/8 dark:border-white/8">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
