import { Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../config/restaurantConfig';

export function ContactSection() {
  const directWhatsappUrl = `https://wa.me/${RESTAURANT_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${RESTAURANT_CONFIG.brandName}, I would like to place an order!`
  )}`;

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 bg-[#FFF9F5] dark:bg-[#15100F] border-t border-[#E9C78C]/35 dark:border-white/8 overflow-hidden transition-colors duration-500"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12">
          <span className="text-xs sm:text-sm font-bold tracking-[0.22em] text-[#E51B16] dark:text-[#FFB52E]">
            VISIT OR ORDER DIRECT
          </span>
          <h2 className="mt-2 font-display text-[clamp(2.4rem,4.5vw,3.75rem)] font-extrabold leading-none tracking-tight text-[#171717] dark:text-white [text-wrap:balance] transition-colors duration-500">
            FIND FIVE FAST FOOD
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Contact Details Liquid Glass Panel */}
          <div className="lg:col-span-5 flex flex-col justify-between p-7 sm:p-9 rounded-3xl liquid-glass">
            <div className="space-y-6">
              <div>
                <h3 className="font-display text-2xl font-bold text-[#171717] dark:text-white transition-colors duration-500">
                  CONTACT & HOURS
                </h3>
                <p className="mt-1 text-sm text-[#686868] dark:text-[#C8C8C8]">
                  Update contact placeholders anytime in{' '}
                  <code className="text-[#E51B16] dark:text-[#FFB52E]">restaurantConfig.ts</code>.
                </p>
              </div>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#E51B16] dark:text-[#FFB52E] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-sm font-semibold text-[#171717] dark:text-white">Location</div>
                    <div className="text-sm text-[#686868] dark:text-[#C8C8C8]">
                      {RESTAURANT_CONFIG.addressLine1}, {RESTAURANT_CONFIG.addressLine2}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#E51B16] dark:text-[#FFB52E] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-sm font-semibold text-[#171717] dark:text-white">
                      Phone & WhatsApp
                    </div>
                    <div className="text-sm text-[#686868] dark:text-[#C8C8C8] tabular-nums">
                      {RESTAURANT_CONFIG.phoneDisplay}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-[#E51B16] dark:text-[#FFB52E] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-sm font-semibold text-[#171717] dark:text-white">Email</div>
                    <div className="text-sm text-[#686868] dark:text-[#C8C8C8]">
                      {RESTAURANT_CONFIG.email}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-[#E51B16] dark:text-[#FFB52E] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-sm font-semibold text-[#171717] dark:text-white">
                      Kitchen Hours
                    </div>
                    <div className="text-sm text-[#686868] dark:text-[#C8C8C8]">
                      {RESTAURANT_CONFIG.openingHours}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#171717]/10 dark:border-white/10">
              <a
                href={directWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="liquid-shine w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#E51B16] via-[#FF641F] to-[#E51B16] text-white text-sm font-bold shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_0_24px_rgba(229,27,22,0.35)] hover:brightness-110 transition-all whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Message Kitchen on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Interactive Google Maps Integration Placeholder (Dual-Theme SVG Map) */}
          <div className="lg:col-span-7 relative rounded-3xl overflow-hidden liquid-glass-card min-h-[360px] flex flex-col justify-between p-6 sm:p-8">
            <svg
              viewBox="0 0 800 480"
              className="absolute inset-0 w-full h-full object-cover opacity-80 dark:opacity-55"
              preserveAspectRatio="xMidYMid slice"
              aria-hidden="true"
            >
              <defs>
                <radialGradient id="mapGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FF641F" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="transparent" stopOpacity="0" />
                </radialGradient>
              </defs>
              <rect width="800" height="480" className="fill-[#FFF0E5] dark:fill-[#0b0808]" />
              <g className="stroke-[#E9C78C]/55 dark:stroke-[#281616]" strokeWidth="1.5">
                <line x1="0" y1="80" x2="800" y2="80" />
                <line x1="0" y1="180" x2="800" y2="180" />
                <line x1="0" y1="290" x2="800" y2="290" />
                <line x1="0" y1="390" x2="800" y2="390" />
                <line x1="120" y1="0" x2="120" y2="480" />
                <line x1="280" y1="0" x2="280" y2="480" />
                <line x1="440" y1="0" x2="440" y2="480" />
                <line x1="620" y1="0" x2="620" y2="480" />
              </g>
              <path
                d="M -20 340 Q 220 260 400 240 T 820 140"
                fill="none"
                className="stroke-[#FFE1CF] dark:stroke-[#361c1c]"
                strokeWidth="12"
              />
              <path
                d="M 240 -20 Q 320 220 400 240 T 520 500"
                fill="none"
                className="stroke-[#FFE1CF]/80 dark:stroke-[#2d1717]"
                strokeWidth="9"
              />
              <circle cx="400" cy="240" r="185" fill="url(#mapGlow)" />
            </svg>

            <div className="relative z-10 flex items-center justify-between gap-4">
              <div className="px-3.5 py-1.5 rounded-lg liquid-glass text-xs font-medium text-[#171717] dark:text-zinc-200 tabular-nums">
                Google Maps Placeholder · {RESTAURANT_CONFIG.mapCoordinatesLabel}
              </div>
            </div>

            <div className="relative z-10 my-auto flex flex-col items-center justify-center py-6">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#E51B16] via-[#FF641F] to-[#FFB52E] flex items-center justify-center shadow-[0_0_36px_rgba(229,27,22,0.55)] border border-white/40">
                <MapPin className="w-6 h-6 text-white" aria-hidden="true" />
              </div>
              <div className="mt-3 px-5 py-2.5 rounded-xl liquid-glass text-center">
                <p className="font-display text-lg font-bold tracking-wide text-[#171717] dark:text-white">
                  FIVE FAST FOOD
                </p>
                <p className="text-xs text-[#E51B16] dark:text-[#FFB52E] font-medium">
                  {RESTAURANT_CONFIG.addressLine1}
                </p>
              </div>
            </div>

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl liquid-glass">
              <div>
                <p className="text-xs text-[#686868] dark:text-[#C8C8C8]">Directions & Embed Ready</p>
                <p className="text-sm font-semibold text-[#171717] dark:text-white">
                  {RESTAURANT_CONFIG.addressLine2}
                </p>
              </div>
              <a
                href={RESTAURANT_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/80 dark:bg-white/[0.08] border border-[#E9C78C]/60 dark:border-white/15 text-[#171717] dark:text-white text-xs sm:text-sm font-semibold hover:bg-[#E51B16] hover:text-white hover:border-transparent transition-colors whitespace-nowrap"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
