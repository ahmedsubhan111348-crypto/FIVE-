import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Menu, X, Flame } from 'lucide-react';
import { ThemeMode } from '../hooks/useTheme';
import { ThemeToggle } from './ThemeToggle';
import { MagneticButton } from './MagneticButton';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'menu', label: 'Our Menu' },
  { id: 'offers', label: 'Special Offers' },
  { id: 'contact', label: 'Contact' },
] as const;

export function Navbar({ cartCount, onOpenCart, theme, onToggleTheme }: NavbarProps) {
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
        className={`mx-auto flex items-center justify-between gap-6 lg:gap-8 transition-all duration-500 ${
          scrolled
            ? 'max-w-5xl px-4 sm:px-6 py-2.5 rounded-2xl liquid-glass'
            : 'max-w-7xl px-5 sm:px-7 py-3 rounded-2xl liquid-glass'
        }`}
      >
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('home');
          }}
          className="flex items-center gap-2.5 text-[#171717] dark:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF641F] rounded-md transition-colors duration-500"
        >
          <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#E51B16] via-[#FF641F] to-[#FFB52E] flex items-center justify-center shadow-[0_0_20px_rgba(229,27,22,0.45)]">
            <Flame className="w-4 h-4 text-white" aria-hidden="true" />
          </span>
          <span className="font-display text-xl sm:text-2xl font-extrabold tracking-wider">
            FIVE FAST FOOD
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-7" aria-label="Main navigation">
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
                className={`relative py-1.5 text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF641F] rounded ${
                  isActive
                    ? 'text-[#171717] dark:text-white font-semibold'
                    : 'text-[#686868] hover:text-[#171717] dark:text-[#C8C8C8]/80 dark:hover:text-white'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-indicator"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-[#E51B16] via-[#FF641F] to-[#E9C78C] dark:to-[#FFB52E] shadow-[0_0_10px_rgba(255,100,31,0.65)]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Theme Toggle + Magnetic Cart CTA + Mobile Hamburger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />

          <MagneticButton
            onClick={onOpenCart}
            ariaLabel={`Open shopping bag with ${cartCount} items`}
            strength={0.22}
            className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#E51B16] via-[#FF641F] to-[#E51B16] text-white text-sm font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_8px_24px_rgba(229,27,22,0.35)] hover:shadow-[0_10px_30px_rgba(255,100,31,0.5)] transition-shadow whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span className="hidden sm:inline">Cart</span>
            <motion.span
              key={cartCount}
              initial={{ scale: 0.75 }}
              animate={{ scale: 1 }}
              className="inline-flex items-center justify-center min-w-[1.35rem] h-[1.35rem] px-1 rounded-md bg-black/30 text-xs font-bold tabular-nums text-[#FFF0E5] dark:text-[#FFB52E]"
            >
              {cartCount}
            </motion.span>
          </MagneticButton>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl liquid-glass text-[#171717] dark:text-white transition-colors cursor-pointer"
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
                        ? 'bg-gradient-to-r from-[#E51B16]/15 via-[#FF641F]/10 to-transparent text-[#171717] dark:text-white border border-[#E51B16]/35'
                        : 'text-[#686868] dark:text-[#C8C8C8] hover:bg-black/5 dark:hover:bg-white/5 hover:text-[#171717] dark:hover:text-white'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && <span className="w-1.5 h-4 rounded-full bg-[#E51B16] dark:bg-[#FFB52E]" />}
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
