import { Flame, Instagram, Facebook, MessageCircle, Share2 } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../config/restaurantConfig';

export function Footer() {
  const whatsappUrl = `https://wa.me/${RESTAURANT_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${RESTAURANT_CONFIG.brandName}, I want to place an order!`
  )}`;

  const quickLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Our Menu', href: '#menu' },
    { label: 'Special Offers', href: '#offers' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="relative bg-white dark:bg-[#060606] border-t border-[#E9C78C]/40 dark:border-white/10 pt-16 pb-10 overflow-hidden transition-colors duration-500">
      <div
        className="pointer-events-none hidden dark:block absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-44 rounded-full blur-[120px] opacity-25"
        style={{
          background:
            'radial-gradient(circle, rgba(72,11,11,0.8) 0%, rgba(229,27,22,0.25) 55%, transparent 80%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#171717]/10 dark:border-white/8">
          <div className="md:col-span-5 space-y-4">
            <a href="#home" className="inline-flex items-center gap-2.5 text-[#171717] dark:text-white">
              <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#E51B16] via-[#FF641F] to-[#FFB52E] flex items-center justify-center shadow-[0_0_20px_rgba(229,27,22,0.4)]">
                <Flame className="w-5 h-5 text-white" aria-hidden="true" />
              </span>
              <span className="font-display text-2xl font-extrabold tracking-wider">
                {RESTAURANT_CONFIG.brandName}
              </span>
            </a>

            <p className="text-sm text-[#686868] dark:text-[#C8C8C8] leading-relaxed max-w-sm">
              Bold Flavours. Fresh Moments. Unforgettable Taste. Crispy Zinger burgers, smoky Chapli
              burgers, flaky Kabab Parathas, and loaded fries made fresh every day.
            </p>

            <div className="flex items-center gap-3 pt-1">
              <a
                href={RESTAURANT_CONFIG.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Five Fast Food on Instagram"
                className="w-10 h-10 rounded-xl bg-[#FFF0E5] dark:bg-white/[0.05] border border-[#E9C78C]/55 dark:border-white/12 flex items-center justify-center text-[#171717] dark:text-zinc-300 hover:text-[#E51B16] dark:hover:text-[#FFB52E] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={RESTAURANT_CONFIG.socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Five Fast Food on Facebook"
                className="w-10 h-10 rounded-xl bg-[#FFF0E5] dark:bg-white/[0.05] border border-[#E9C78C]/55 dark:border-white/12 flex items-center justify-center text-[#171717] dark:text-zinc-300 hover:text-[#E51B16] dark:hover:text-[#FFB52E] transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={RESTAURANT_CONFIG.socialLinks.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Five Fast Food Social"
                className="w-10 h-10 rounded-xl bg-[#FFF0E5] dark:bg-white/[0.05] border border-[#E9C78C]/55 dark:border-white/12 flex items-center justify-center text-[#171717] dark:text-zinc-300 hover:text-[#E51B16] dark:hover:text-[#FFB52E] transition-colors"
              >
                <Share2 className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-bold tracking-wider text-[#E51B16] dark:text-[#FFB52E] uppercase mb-4">
              Quick Navigation
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#686868] dark:text-[#C8C8C8] hover:text-[#171717] dark:hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4">
            <h3 className="text-xs font-bold tracking-wider text-[#E51B16] dark:text-[#FFB52E] uppercase">
              Direct Kitchen Line
            </h3>
            <div className="text-sm text-[#686868] dark:text-[#C8C8C8] space-y-1.5">
              <p>{RESTAURANT_CONFIG.addressLine1}</p>
              <p>{RESTAURANT_CONFIG.addressLine2}</p>
              <p className="tabular-nums font-medium text-[#171717] dark:text-white">
                {RESTAURANT_CONFIG.phoneDisplay}
              </p>
              <p>{RESTAURANT_CONFIG.openingHours}</p>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="liquid-shine inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#E51B16] via-[#FF641F] to-[#E51B16] text-white text-sm font-bold shadow-[0_0_24px_rgba(229,27,22,0.3)] hover:brightness-110 transition-all whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Order on WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#686868] dark:text-zinc-500">
          <p>© {new Date().getFullYear()} {RESTAURANT_CONFIG.brandName}. All rights reserved.</p>
          <p>Freshly prepared to order · Direct WhatsApp checkout</p>
        </div>
      </div>
    </footer>
  );
}
