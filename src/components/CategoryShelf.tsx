import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { CartItem, PricelistApp } from '../utils/format';
import { AppCard } from './AppCard';

interface CategoryShelfProps {
  id: string;
  label: string;
  emoji: string;
  tagline: string;
  apps: PricelistApp[];
  layout: 'landscape' | 'grid';
  onAddToCart: (item: Omit<CartItem, 'quantity'>, sourceEl: HTMLElement) => void;
}

export function CategoryShelf({
  id,
  label,
  emoji,
  tagline,
  apps,
  layout,
  onAddToCart,
}: CategoryShelfProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const handleScroll = (direction: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    const distance = Math.max(el.clientWidth * 0.72, 340);
    el.scrollBy({
      left: direction === 'right' ? distance : -distance,
      behavior: 'smooth',
    });
  };

  return (
    <div id={`kategori-${id}`}>
      {/* Category Section Header + Sideways Arrows */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4 px-1">
        <div className="flex items-center gap-3">
          <span
            className="w-11 h-11 rounded-2xl bg-white border-[2.5px] border-[#3a2540] shadow-[0_3px_0_rgba(58,37,64,0.16)] flex items-center justify-center text-2xl shrink-0"
            aria-hidden="true"
          >
            {emoji}
          </span>
          <div>
            <h3 className="font-display text-2xl sm:text-3xl text-[#3a2540] leading-tight">
              {label}
            </h3>
            <p className="font-hand text-lg font-bold text-[#63486b] leading-tight">
              {tagline}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-3">
          <span className="font-hand text-base font-bold text-[#3a2540]/80">
            {apps.length} aplikasi{layout === 'landscape' ? ' · geser ke samping →' : ' ✨'}
          </span>

          {layout === 'landscape' && apps.length > 1 && (
            <div className="inline-flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => handleScroll('left')}
                aria-label={`Geser kiri daftar ${label}`}
                className="sticker-btn-sm w-9 h-9 rounded-full bg-white hover:bg-[#ffd6e8] flex items-center justify-center text-[#3a2540] cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => handleScroll('right')}
                aria-label={`Geser kanan daftar ${label}`}
                className="sticker-btn-sm w-9 h-9 rounded-full bg-[#ffe26f] hover:bg-[#ffd63f] flex items-center justify-center text-[#3a2540] cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Landscape Horizontal Scroll Shelf vs Grid */}
      {layout === 'landscape' ? (
        <div
          ref={scrollRef}
          className="landscape-scroll flex flex-row items-start gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory pb-5 pt-1 px-1"
        >
          {apps.map((app, idx) => (
            <AppCard
              key={app.id}
              app={app}
              animationIndex={idx}
              layout="landscape"
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-start">
          {apps.map((app, idx) => (
            <AppCard
              key={app.id}
              app={app}
              animationIndex={idx}
              layout="grid"
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      )}
    </div>
  );
}
