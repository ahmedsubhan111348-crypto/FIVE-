import { Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../config/restaurantConfig';

export function ContactSection() {
  const directWhatsappUrl = `https://wa.me/${RESTAURANT_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${RESTAURANT_CONFIG.brandName}, I would like to place an order!`
  )}`;

  return (
    <section id="contact" className="relative py-24 sm:py-32 bg-[#080808] border-t border-white/8 overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12">
          <span className="text-xs sm:text-sm font-bold tracking-[0.22em] text-[#FFB52E]">
            VISIT OR ORDER DIRECT
          </span>
          <h2 className="mt-2 font-display text-[clamp(2.4rem,4.5vw,3.75rem)] font-extrabold leading-none tracking-tight text-white [text-wrap:balance]">
            FIND FIVE FAST FOOD
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Contact Details Liquid Glass Panel */}
          <div className="lg:col-span-5 flex flex-col justify-between p-7 sm:p-9 rounded-3xl liquid-glass">
            <div className="space-y-6">
              <div>
                <h3 className="font-display text-2xl font-bold text-white">CONTACT & HOURS</h3>
                <p className="mt-1 text-sm text-zinc-400">
                  Update contact placeholders anytime in <code className="text-[#F5D58A]">restaurantConfig.ts</code>.
                </p>
              </div>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#FFB52E] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-sm font-semibold text-white">Location</div>
                    <div className="text-sm text-zinc-300/80">
                      {RESTAURANT_CONFIG.addressLine1}, {RESTAURANT_CONFIG.addressLine2}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#FFB52E] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-sm font-semibold text-white">Phone & WhatsApp</div>
                    <div className="text-sm text-zinc-300/80 tabular-nums">
                      {RESTAURANT_CONFIG.phoneDisplay}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-[#FFB52E] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-sm font-semibold text-white">Email</div>
                    <div className="text-sm text-zinc-300/80">{RESTAURANT_CONFIG.email}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-[#FFB52E] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-sm font-semibold text-white">Kitchen Hours</div>
                    <div className="text-sm text-zinc-300/80">{RESTAURANT_CONFIG.openingHours}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10">
              <a
                href={directWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="liquid-shine w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#E51B16] via-[#FF641F] to-[#E51B16] text-white text-sm font-bold shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_0_24px_rgba(229,27,22,0.4)] hover:brightness-110 transition-all whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Message Kitchen on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Interactive Google Maps Integration Placeholder */}
          <div className="lg:col-span-7 relative rounded-3xl overflow-hidden liquid-glass-card min-h-[360px] flex flex-col justify-between p-6 sm:p-8">
            <svg
              viewBox="0 0 800 480"
              className="absolute inset-0 w-full h-full object-cover opacity-55"
              preserveAspectRatio="xMidYMid slice"
              aria-hidden="true"
            >
              <defs>
                <radialGradient id="mapGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FF641F" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="#080808" stopOpacity="0" />
                </radialGradient>
              </defs>
              <rect width="800" height="480" fill="#0b0808" />
              <g stroke="#281616" strokeWidth="1.5">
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
                stroke="#361c1c"
                strokeWidth="12"
              />
              <path
                d="M 240 -20 Q 320 220 400 240 T 520 500"
                fill="none"
                stroke="#2d1717"
                strokeWidth="9"
              />
              <circle cx="400" cy="240" r="185" fill="url(#mapGlow)" />
            </svg>

            <div className="relative z-10 flex items-center justify-between gap-4">
              <div className="px-3.5 py-1.5 rounded-lg liquid-glass text-xs font-medium text-zinc-200 tabular-nums">
                Google Maps Placeholder · {RESTAURANT_CONFIG.mapCoordinatesLabel}
              </div>
            </div>

            <div className="relative z-10 my-auto flex flex-col items-center justify-center py-6">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#E51B16] via-[#FF641F] to-[#FFB52E] flex items-center justify-center shadow-[0_0_36px_rgba(229,27,22,0.65)] border border-white/30">
                <MapPin className="w-6 h-6 text-white" aria-hidden="true" />
              </div>
              <div className="mt-3 px-5 py-2.5 rounded-xl liquid-glass text-center">
                <p className="font-display text-lg font-bold tracking-wide text-white">
                  FIVE FAST FOOD
                </p>
                <p className="text-xs text-[#F5D58A]">{RESTAURANT_CONFIG.addressLine1}</p>
              </div>
            </div>

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl liquid-glass">
              <div>
                <p className="text-xs text-zinc-400">Directions & Embed Ready</p>
                <p className="text-sm font-medium text-white">{RESTAURANT_CONFIG.addressLine2}</p>
              </div>
              <a
                href={RESTAURANT_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.08] border border-white/15 text-white text-xs sm:text-sm font-semibold hover:bg-white/15 transition-colors whitespace-nowrap"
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
