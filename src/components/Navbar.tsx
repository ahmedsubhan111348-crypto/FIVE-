import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Menu, X, Flame } from 'lucide-react';
import { MagneticButton } from './MagneticButton';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'menu', label: 'Our Menu' },
  { id: 'offers', label: 'Special Offers' },
  { id: 'contact', label: 'Contact' },
] as const;

export function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);

      const offsets = NAV_LINKS.map((link) => {
        const el = document.getElementById(link.id);
        if (!el) return { id: link.id, top: Infinity };
        const rect = el.getBoundingClientRect();
        return { id: link.id, top: Math.abs(rect.top - 150) };
      });

      const nearest = offsets.reduce((prev, curr) => (curr.top < prev.top ? curr : prev), offsets[0]);
      if (nearest && nearest.top < 760) {
        setActiveSection(nearest.id);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? 'py-2.5 px-4 sm:px-8' : 'py-4 px-4 sm:px-8'
      }`}
    >
      <div
        className={`mx-auto flex items-center justify-between gap-8 transition-all duration-500 ${
          scrolled
            ? 'max-w-5xl px-5 sm:px-6 py-2.5 rounded-2xl liquid-glass shadow-[0_20px_60px_rgba(72,11,11,0.45)]'
            : 'max-w-7xl px-5 sm:px-7 py-3 rounded-2xl bg-white/[0.04] backdrop-blur-xl border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_12px_36px_rgba(0,0,0,0.45)]'
        }`}
      >
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('home');
          }}
          className="flex items-center gap-2.5 text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB52E] rounded-md"
        >
          <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#E51B16] via-[#FF641F] to-[#FFB52E] flex items-center justify-center shadow-[0_0_20px_rgba(229,27,22,0.55)]">
            <Flame className="w-4 h-4 text-white" aria-hidden="true" />
          </span>
          <span className="font-display text-2xl font-extrabold tracking-wider">
            FIVE FAST FOOD
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.id);
                }}
                className={`relative py-1.5 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB52E] rounded ${
                  isActive ? 'text-white' : 'text-zinc-300/80 hover:text-white'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-indicator"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-[#E51B16] via-[#FF641F] to-[#F5D58A] shadow-[0_0_10px_rgba(255,100,31,0.8)]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Magnetic Liquid Glass Cart CTA + Mobile Hamburger */}
        <div className="flex items-center gap-3 shrink-0">
          <MagneticButton
            onClick={onOpenCart}
            ariaLabel={`Open shopping bag with ${cartCount} items`}
            strength={0.22}
            className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#E51B16] via-[#FF641F] to-[#E51B16] text-white text-sm font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_0_26px_rgba(229,27,22,0.45)] hover:shadow-[0_0_34px_rgba(255,100,31,0.6)] transition-shadow whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span>Cart</span>
            <motion.span
              key={cartCount}
              initial={{ scale: 0.75 }}
              animate={{ scale: 1 }}
              className="inline-flex items-center justify-center min-w-[1.35rem] h-[1.35rem] px-1 rounded-md bg-black/40 text-xs font-bold tabular-nums text-[#F5D58A]"
            >
              {cartCount}
            </motion.span>
          </MagneticButton>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white/[0.06] border border-white/15 text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Glass Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden mt-2.5 mx-auto max-w-5xl rounded-2xl liquid-glass p-4"
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.id);
                    }}
                    className={`flex items-center justify-between px-4 py-3.5 rounded-xl text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-gradient-to-r from-[#E51B16]/25 via-[#480B0B]/50 to-transparent text-white border border-[#FF641F]/40'
                        : 'text-zinc-300 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && <span className="w-1.5 h-4 rounded-full bg-[#FFB52E]" />}
                  </a>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
