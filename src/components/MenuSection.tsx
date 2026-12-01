import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Plus, Minus, ShoppingBag, Check } from 'lucide-react';
import { MENU_ITEMS } from '../data/restaurantData';
import { RESTAURANT_CONFIG } from '../config/restaurantConfig';
import { CartItem, MenuItem } from '../types/restaurant';
import { DishVisual } from './DishVisual';
import { TiltCard } from './TiltCard';
import { MagneticButton } from './MagneticButton';

interface MenuSectionProps {
  cart: CartItem[];
  onAddToCart: (item: MenuItem) => void;
  onUpdateQuantity: (itemId: string, delta: number) => void;
}

const CATEGORIES = ['All', 'Burgers', 'Parathas & Wraps', 'Loaded Fries'] as const;
type CategoryFilter = (typeof CATEGORIES)[number];

export function MenuSection({ cart, onAddToCart, onUpdateQuantity }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const filteredItems =
    activeCategory === 'All'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  const getItemQuantity = (id: string) => {
    const found = cart.find((c) => c.item.id === id);
    return found ? found.quantity : 0;
  };

  const handleAdd = (item: MenuItem) => {
    onAddToCart(item);
    setJustAddedId(item.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === item.id ? null : curr));
    }, 900);
  };

  return (
    <section
      id="menu"
      className="relative py-24 sm:py-32 bg-white dark:bg-[#080808] border-t border-[#E9C78C]/35 dark:border-white/8 overflow-hidden transition-colors duration-500"
    >
      {/* Night Mode Dramatic Glow */}
      <div
        className="pointer-events-none hidden dark:block absolute top-20 -right-24 w-[520px] h-[520px] rounded-full blur-[160px] opacity-35"
        style={{
          background:
            'radial-gradient(circle, rgba(229,27,22,0.38) 0%, rgba(72,11,11,0.5) 45%, transparent 74%)',
        }}
        aria-hidden="true"
      />

      {/* White Mode Warm Peach-Cream Glow */}
      <div
        className="pointer-events-none dark:hidden absolute top-16 -right-24 w-[520px] h-[520px] rounded-full blur-[150px] opacity-75"
        style={{
          background:
            'radial-gradient(circle, rgba(255,225,207,0.9) 0%, rgba(255,240,229,0.6) 45%, transparent 74%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Header + Glass Category Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <span className="text-xs sm:text-sm font-bold tracking-[0.22em] text-[#E51B16] dark:text-[#FFB52E]">
              SIGNATURE MENU
            </span>
            <h2 className="mt-2 font-display text-[clamp(2.5rem,4.6vw,4rem)] font-extrabold leading-none tracking-tight text-[#171717] dark:text-white [text-wrap:balance] transition-colors duration-500">
              CRAFTED FOR PURE APPETITE
            </h2>
            <p className="mt-3 max-w-xl text-sm sm:text-base text-[#686868] dark:text-[#C8C8C8] transition-colors duration-500">
              Nine signature combos, flaky parathas, and molten loaded fries—each photographed fresh from our kitchen.
            </p>
          </div>

          <div
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl liquid-glass self-start md:self-auto"
            role="tablist"
            aria-label="Menu categories"
          >
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF641F] ${
                    isSelected
                      ? 'text-white'
                      : 'text-[#686868] hover:text-[#171717] dark:text-[#C8C8C8] dark:hover:text-white'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="menu-category-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#E51B16] via-[#FF641F] to-[#E51B16] shadow-[0_0_20px_rgba(229,27,22,0.4)]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column 3D Liquid Glass Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
          {filteredItems.map((item, idx) => {
            const quantity = getItemQuantity(item.id);
            const isJustAdded = justAddedId === item.id;

            return (
              <TiltCard
                key={item.id}
                delay={prefersReducedMotion ? 0 : Math.min(idx * 0.05, 0.25)}
                className="rounded-3xl overflow-hidden flex flex-col hover:border-[#FF641F]/60 dark:hover:border-[#FFB52E]/50"
              >
                {/* 4:3 Photorealistic Food Frame */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#15100F]">
                  <DishVisual item={item} />

                  {/* Floating Highlight Tag (BEST SELLER / OUR SPECIAL) */}
                  {item.badge && (
                    <div
                      className={`absolute top-4 left-4 z-20 px-3.5 py-1.5 rounded-lg text-[11px] font-extrabold tracking-wider shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-md ${
                        item.badge === 'OUR SPECIAL'
                          ? 'bg-gradient-to-r from-[#E9C78C] via-[#FFB52E] to-[#FF641F] text-[#171717]'
                          : 'bg-gradient-to-r from-[#FF641F] to-[#E51B16] text-white border border-white/25'
                      }`}
                    >
                      {item.badge}
                    </div>
                  )}

                  {/* Glowing Red-Orange Price Badge */}
                  <div className="absolute top-4 right-4 z-20 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#E51B16] to-[#FF641F] text-white text-sm font-extrabold tracking-tight tabular-nums shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_8px_24px_rgba(229,27,22,0.45)]">
                    {RESTAURANT_CONFIG.currency} {item.price}
                  </div>
                </div>

                {/* Liquid Glass Body */}
                <div className="relative z-10 flex-1 flex flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#686868] dark:text-[#C8C8C8] mb-2 transition-colors duration-500">
                      <span className="text-[#E51B16] dark:text-[#FFB52E] font-semibold">
                        {item.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.serves}</span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-[1.7rem] font-bold leading-tight text-[#171717] dark:text-white group-hover:text-[#E51B16] dark:group-hover:text-[#FFB52E] transition-colors">
                      {item.name}
                    </h3>

                    <p className="mt-2.5 text-sm text-[#686868] dark:text-[#C8C8C8] leading-relaxed line-clamp-3 transition-colors duration-500">
                      {item.description}
                    </p>
                  </div>

                  {/* Interactive Price + Magnetic Add to Cart Footer */}
                  <div className="mt-6 pt-4 border-t border-[#171717]/10 dark:border-white/10 flex items-center justify-between gap-4">
                    <div>
                      <span className="block text-[11px] text-[#686868] dark:text-[#C8C8C8]">
                        Menu Price
                      </span>
                      <span className="font-display text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-[#171717] to-[#E51B16] dark:from-white dark:to-[#FFB52E] bg-clip-text text-transparent tabular-nums">
                        {RESTAURANT_CONFIG.currency} {item.price}
                      </span>
                    </div>

                    {quantity === 0 ? (
                      <MagneticButton
                        onClick={() => handleAdd(item)}
                        strength={0.18}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FFF0E5] dark:bg-white/[0.08] border border-[#E9C78C]/70 dark:border-white/15 text-[#171717] dark:text-white text-sm font-semibold hover:bg-gradient-to-r hover:from-[#E51B16] hover:to-[#FF641F] hover:text-white hover:border-transparent hover:shadow-[0_0_24px_rgba(229,27,22,0.45)] transition-all whitespace-nowrap"
                      >
                        {isJustAdded ? (
                          <>
                            <Check className="w-4 h-4 text-[#E51B16] dark:text-[#FFB52E]" aria-hidden="true" />
                            <span>Added</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="w-4 h-4 text-[#E51B16] dark:text-[#FFB52E]" aria-hidden="true" />
                            <span>Add to Cart</span>
                          </>
                        )}
                      </MagneticButton>
                    ) : (
                      <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#FFF0E5] dark:bg-black/60 border border-[#E51B16]/40 dark:border-[#FFB52E]/45">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="w-9 h-9 rounded-lg flex items-center justify-center text-[#171717] dark:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-8 text-center text-sm font-bold text-[#E51B16] dark:text-[#FFB52E] tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="w-9 h-9 rounded-lg flex items-center justify-center bg-gradient-to-r from-[#E51B16] to-[#FF641F] text-white hover:brightness-110 transition-all cursor-pointer"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
