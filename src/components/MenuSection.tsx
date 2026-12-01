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
    <section id="menu" className="relative py-24 sm:py-32 bg-[#080808] border-t border-white/8 overflow-hidden">
      {/* Layered Deep Burgundy & Amber Ambient Glow */}
      <div
        className="pointer-events-none absolute top-20 -right-24 w-[520px] h-[520px] rounded-full blur-[160px] opacity-35"
        style={{
          background:
            'radial-gradient(circle, rgba(229,27,22,0.38) 0%, rgba(72,11,11,0.5) 45%, transparent 74%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-10 -left-24 w-[460px] h-[460px] rounded-full blur-[150px] opacity-25"
        style={{
          background: 'radial-gradient(circle, rgba(255,181,46,0.28) 0%, transparent 72%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Header + Glass Category Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <span className="text-xs sm:text-sm font-bold tracking-[0.22em] text-[#FFB52E]">
              SIGNATURE MENU
            </span>
            <h2 className="mt-2 font-display text-[clamp(2.5rem,4.6vw,4rem)] font-extrabold leading-none tracking-tight text-white [text-wrap:balance]">
              CRAFTED FOR PURE APPETITE
            </h2>
            <p className="mt-3 max-w-xl text-sm sm:text-base text-zinc-400">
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
                  className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB52E] ${
                    isSelected ? 'text-white' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="menu-category-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#E51B16] via-[#FF641F] to-[#E51B16] shadow-[0_0_20px_rgba(229,27,22,0.45)]"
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
                className="rounded-3xl overflow-hidden flex flex-col hover:border-[#FFB52E]/45"
              >
                {/* 4:3 Photorealistic Food Frame */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0a0808]">
                  <DishVisual item={item} />

                  {/* Floating Highlight Tag (BEST SELLER / OUR SPECIAL) */}
                  {item.badge && (
                    <div
                      className={`absolute top-4 left-4 z-20 px-3.5 py-1.5 rounded-lg text-[11px] font-extrabold tracking-wider shadow-[0_8px_24px_rgba(0,0,0,0.6)] backdrop-blur-md ${
                        item.badge === 'OUR SPECIAL'
                          ? 'bg-gradient-to-r from-[#F5D58A] via-[#FFB52E] to-[#FF641F] text-[#080808]'
                          : 'bg-gradient-to-r from-[#FF641F] to-[#E51B16] text-white border border-white/20'
                      }`}
                    >
                      {item.badge}
                    </div>
                  )}

                  {/* Glowing Red-Gold Price Tag */}
                  <div className="absolute top-4 right-4 z-20 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#E51B16] to-[#FF641F] text-white text-sm font-extrabold tracking-tight tabular-nums shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_8px_24px_rgba(229,27,22,0.55)]">
                    {RESTAURANT_CONFIG.currency} {item.price}
                  </div>
                </div>

                {/* Liquid Glass Body */}
                <div className="relative z-10 flex-1 flex flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-zinc-400 mb-2">
                      <span className="text-[#F5D58A]/90 font-medium">{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.serves}</span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-[1.7rem] font-bold leading-tight text-white group-hover:text-[#F5D58A] transition-colors">
                      {item.name}
                    </h3>

                    <p className="mt-2.5 text-sm text-zinc-300/80 leading-relaxed line-clamp-3">
                      {item.description}
                    </p>
                  </div>

                  {/* Interactive Price + Magnetic Add to Cart Footer */}
                  <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                    <div>
                      <span className="block text-[11px] text-zinc-400">Menu Price</span>
                      <span className="font-display text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-white to-[#F5D58A] bg-clip-text text-transparent tabular-nums">
                        {RESTAURANT_CONFIG.currency} {item.price}
                      </span>
                    </div>

                    {quantity === 0 ? (
                      <MagneticButton
                        onClick={() => handleAdd(item)}
                        strength={0.18}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.08] border border-white/15 text-white text-sm font-semibold hover:bg-gradient-to-r hover:from-[#E51B16] hover:to-[#FF641F] hover:border-transparent hover:shadow-[0_0_24px_rgba(229,27,22,0.5)] transition-all whitespace-nowrap"
                      >
                        {isJustAdded ? (
                          <>
                            <Check className="w-4 h-4 text-[#F5D58A]" aria-hidden="true" />
                            <span>Added</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="w-4 h-4 text-[#FFB52E]" aria-hidden="true" />
                            <span>Add to Cart</span>
                          </>
                        )}
                      </MagneticButton>
                    ) : (
                      <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-black/60 border border-[#FFB52E]/45 shadow-[0_0_20px_rgba(255,181,46,0.18)]">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="w-9 h-9 rounded-lg flex items-center justify-center text-white hover:bg-white/10 transition-colors cursor-pointer"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-8 text-center text-sm font-bold text-[#F5D58A] tabular-nums">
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
