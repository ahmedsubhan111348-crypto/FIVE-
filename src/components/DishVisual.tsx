import { useState } from 'react';
import { Flame } from 'lucide-react';
import { MenuItem } from '../types/restaurant';

interface DishVisualProps {
  item: MenuItem;
  className?: string;
}

/**
 * Renders the studio-generated food photograph with smooth hover zoom,
 * luxury scrim, and a resilient dark fallback container.
 */
export function DishVisual({ item, className = '' }: DishVisualProps) {
  const [imgError, setImgError] = useState(false);

  if (item.image && !imgError) {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-[#0a0808] ${className}`}>
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-[#080808]/15 to-transparent"
          aria-hidden="true"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-[#0a0808] flex flex-col items-center justify-center p-6 text-center ${className}`}
      style={{
        background:
          'radial-gradient(circle at 50% 45%, rgba(255,100,31,0.2) 0%, rgba(72,11,11,0.3) 45%, #080808 85%)',
      }}
    >
      <Flame className="w-9 h-9 text-[#FFB52E] mb-2" aria-hidden="true" />
      <span className="font-display text-xl font-bold tracking-wide text-white/90">{item.name}</span>
    </div>
  );
}
