import { Columns2, LayoutGrid, Search, X } from 'lucide-react';
import { ACCENT_STYLES, type AccentKey } from '../utils/format';

export interface CategoryItem {
  id: string;
  label: string;
  emoji: string;
  accent: string;
  tagline: string;
}

interface CategoryTabsProps {
  categories: CategoryItem[];
  activeCategory: string;
  onSelectCategory: (id: string) => void;
  searchQuery: string;
  onSearchChange: (val: string) => void;
  countsByCategory: Record<string, number>;
  resultCount: number;
  layout: 'landscape' | 'grid';
  onLayoutChange: (mode: 'landscape' | 'grid') => void;
}

export function CategoryTabs({
  categories,
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  countsByCategory,
  resultCount,
  layout,
  onLayoutChange,
}: CategoryTabsProps) {
  return (
    <div className="bg-white/88 backdrop-blur-md sticker-card p-4 sm:p-5">
      {/* Search bar */}
      <div className="relative">
        <Search
          className="w-5 h-5 text-[#ef3d8b] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
          aria-hidden="true"
        />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Cari aplikasi favoritmu... (misal: Netflix, Canva, Spotify)"
          aria-label="Cari aplikasi"
          className="w-full rounded-full bg-[#fff7fb] border-[2.5px] border-[#3a2540] pl-12 pr-12 py-3 text-sm sm:text-base font-bold text-[#3a2540] placeholder:text-[#8f7499] focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#ef3d8b]/50 transition-colors"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange('')}
            aria-label="Hapus pencarian"
            className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#ffd6e8] border-2 border-[#3a2540] flex items-center justify-center text-[#3a2540] hover:bg-[#ffbddb] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Category filter buttons */}
      <div
        role="tablist"
        aria-label="Filter kategori aplikasi"
        className="flex flex-wrap items-center gap-2 sm:gap-2.5 mt-4"
      >
        {categories.map((cat) => {
          const isActive = activeCategory === cat.id;
          const accent = ACCENT_STYLES[(cat.accent as AccentKey) || 'pink'];
          const count = countsByCategory[cat.id] ?? 0;

          return (
            <button
              key={cat.id}
              role="tab"
              type="button"
              aria-selected={isActive}
              onClick={() => onSelectCategory(cat.id)}
              className={`sticker-btn-sm inline-flex items-center gap-1.5 sm:gap-2 rounded-full px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${accent.ring} ${
                isActive
                  ? accent.tabActiveBg
                  : 'bg-white text-[#3a2540] hover:bg-[#fff2f8]'
              }`}
            >
              <span aria-hidden="true">{cat.emoji}</span>
              <span>{cat.label}</span>
              <span
                className={`text-[11px] font-bold tabular-nums px-1.5 py-0.5 rounded-full ${
                  isActive
                    ? 'bg-white/30 text-current'
                    : 'bg-[#f4eef6] text-[#63486b]'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Search summary + Landscape/Grid toggle */}
      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-hand font-bold text-[#63486b] px-1">
        <div className="flex items-center gap-2">
          <span>
            Menampilkan <strong className="font-sans tabular-nums text-[#3a2540]">{resultCount}</strong> aplikasi
            {searchQuery ? ` untuk "${searchQuery}"` : ''} ✨
          </span>
          {searchQuery && (
            <button
              type="button"
              onClick={() => {
                onSearchChange('');
                onSelectCategory('all');
              }}
              className="text-[#ef3d8b] underline font-sans font-bold text-xs cursor-pointer"
            >
              Reset
            </button>
          )}
        </div>

        <div
          className="inline-flex items-center gap-1 bg-[#fff0f6] border-2 border-[#3a2540] rounded-full p-0.5 font-sans"
          role="group"
          aria-label="Pilih tampilan daftar"
        >
          <button
            type="button"
            onClick={() => onLayoutChange('landscape')}
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
              layout === 'landscape'
                ? 'bg-[#ef3d8b] text-white'
                : 'text-[#3a2540] hover:bg-white/70'
            }`}
          >
            <Columns2 className="w-3.5 h-3.5" />
            <span>Landscape</span>
          </button>
          <button
            type="button"
            onClick={() => onLayoutChange('grid')}
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
              layout === 'grid'
                ? 'bg-[#ef3d8b] text-white'
                : 'text-[#3a2540] hover:bg-white/70'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>Grid</span>
          </button>
        </div>
      </div>
    </div>
  );
}
