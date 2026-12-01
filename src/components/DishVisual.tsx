import { useState } from 'react';
import { Flame } from 'lucide-react';
import { MenuItem } from '../types/restaurant';

interface DishVisualProps {
  item: MenuItem;
  className?: string;
}

/**
 * Renders the studio-generated food photograph with smooth hover zoom,
 * theme-adaptive scrim, and a resilient fallback container.
 */
export function DishVisual({ item, className = '' }: DishVisualProps) {
  const [imgError, setImgError] = useState(false);

  if (item.image && !imgError) {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-[#15100F] ${className}`}>
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent dark:from-[#080808]/85 dark:via-[#080808]/15"
          aria-hidden="true"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-[#FFF0E5] dark:bg-[#15100F] flex flex-col items-center justify-center p-6 text-center ${className}`}
    >
      <Flame className="w-9 h-9 text-[#E51B16] dark:text-[#FFB52E] mb-2" aria-hidden="true" />
      <span className="font-display text-xl font-bold tracking-wide text-[#171717] dark:text-white/90">
        {item.name}
      </span>
    </div>
  );
}
