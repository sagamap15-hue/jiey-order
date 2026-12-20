import { useEffect, useMemo, useRef, useState } from 'react';
import { CATEGORIES, PRICELIST } from './data/pricelist.js';
import type { CartItem, PricelistApp } from './utils/format';
import {
  DreamyBackground,
  FlyingStarsLayer,
  SparkleSvg,
  type FlyingStarData,
} from './components/Decorations';
import { Hero } from './components/Hero';
import { CategoryTabs } from './components/CategoryTabs';
import { CategoryShelf } from './components/CategoryShelf';
import { CartDrawer } from './components/CartDrawer';
import { HowToOrder } from './components/HowToOrder';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

const CART_STORAGE_KEY = 'kedai_jieyaeong_cart_v1';
const TWITTER_STORAGE_KEY = 'kedai_jieyaeong_twitter_v1';
const STAR_COLORS = ['#FFE26F', '#EF3D8B', '#61D0FF', '#B5ED79'];

const TYPED_PRICELIST = PRICELIST as PricelistApp[];

function loadSavedCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadSavedTwitter(): string {
  try {
    return localStorage.getItem(TWITTER_STORAGE_KEY) || '';
  } catch {
    return '';
  }
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [layout, setLayout] = useState<'landscape' | 'grid'>('landscape');
  const [cartItems, setCartItems] = useState<CartItem[]>(loadSavedCart);
  const [twitterHandle, setTwitterHandle] = useState<string>(loadSavedTwitter);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isCartBouncing, setIsCartBouncing] = useState<boolean>(false);
  const [flyingStars, setFlyingStars] = useState<FlyingStarData[]>([]);

  const cartButtonRef = useRef<HTMLButtonElement | null>(null);
  const starIdRef = useRef<number>(1);

  // Persist cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  // Persist Twitter/X handle to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(TWITTER_STORAGE_KEY, twitterHandle);
    } catch {
      // Ignore storage quota errors
    }
  }, [twitterHandle]);

  // Category counts for filter tabs
  const countsByCategory = useMemo(() => {
    const counts: Record<string, number> = { all: TYPED_PRICELIST.length };
    TYPED_PRICELIST.forEach((app) => {
      counts[app.category] = (counts[app.category] || 0) + 1;
    });
    return counts;
  }, []);

  // Filtered list based on selected tab & search query
  const filteredApps = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return TYPED_PRICELIST.filter((app) => {
      const matchesCat = activeCategory === 'all' || app.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;

      if (app.name.toLowerCase().includes(q)) return true;
      if (app.category.toLowerCase().includes(q)) return true;
      return app.plans.some(
        (p) =>
          p.type.toLowerCase().includes(q) ||
          p.items.some((i) => i.duration.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, searchQuery]);

  // Group filtered apps into the 4 category sections
  const groupedSections = useMemo(() => {
    const categoryOrder = CATEGORIES.filter((c) => c.id !== 'all');
    return categoryOrder
      .map((cat) => ({
        ...cat,
        apps: filteredApps.filter((app) => app.category === cat.id),
      }))
      .filter((section) => section.apps.length > 0);
  }, [filteredApps]);

  const totalCartItems = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  // Trigger flying star animation from clicked button -> floating cart button
  const triggerFlyingStar = (sourceEl: HTMLElement) => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) return;

    const srcRect = sourceEl.getBoundingClientRect();
    const targetRect = cartButtonRef.current?.getBoundingClientRect();

    const startX = srcRect.left + srcRect.width / 2;
    const startY = srcRect.top + srcRect.height / 2;
    const targetX = targetRect ? targetRect.left + targetRect.width / 2 : window.innerWidth - 60;
    const targetY = targetRect ? targetRect.top + targetRect.height / 2 : window.innerHeight - 60;

    const id = starIdRef.current++;
    const color = STAR_COLORS[id % STAR_COLORS.length];

    setFlyingStars((prev) => [
      ...prev,
      { id, startX, startY, dx: targetX - startX, dy: targetY - startY, color },
    ]);

    setTimeout(() => {
      setIsCartBouncing(true);
      setTimeout(() => setIsCartBouncing(false), 450);
    }, 520);

    setTimeout(() => {
      setFlyingStars((prev) => prev.filter((s) => s.id !== id));
    }, 760);
  };

  const handleAddToCart = (newItem: Omit<CartItem, 'quantity'>, sourceEl: HTMLElement) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === newItem.key);
      if (existing) {
        return prev.map((item) =>
          item.key === newItem.key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...newItem, quantity: 1 }];
    });

    triggerFlyingStar(sourceEl);
  };

  const handleUpdateQuantity = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  return (
    <div className="min-h-screen relative text-[#3a2540]">
      {/* Configurable pastel star background */}
      <DreamyBackground />

      {/* Flying star overlay */}
      <FlyingStarsLayer stars={flyingStars} />

      {/* Hero + Top Bar + Marquee */}
      <Hero cartCount={totalCartItems} onOpenCart={() => setIsCartOpen(true)} />

      {/* Main Content */}
      <main>
        {/* Pricelist Section */}
        <section id="pricelist" className="max-w-6xl mx-auto px-4 sm:px-6 pt-4 sm:pt-6">
          <div className="text-center mb-6 sm:mb-8">
            <div className="inline-flex items-center gap-2 font-hand text-xl sm:text-2xl font-bold text-[#9d174d]">
              <SparkleSvg className="w-5 h-5 animate-twinkle" color="#FFE26F" />
              <span>Daftar harga lengkap &amp; transparan</span>
              <SparkleSvg className="w-5 h-5 animate-twinkle [animation-delay:0.8s]" color="#61D0FF" />
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl title-glitter-sm mt-1">
              Pricelist Kedai Jieyaeong
            </h2>
          </div>

          {/* Search & Category Tabs + Landscape/Grid Toggle */}
          <CategoryTabs
            categories={CATEGORIES}
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            countsByCategory={countsByCategory}
            resultCount={filteredApps.length}
            layout={layout}
            onLayoutChange={setLayout}
          />

          {/* Results */}
          {groupedSections.length === 0 ? (
            <div className="mt-8 bg-white/92 sticker-card p-10 text-center space-y-3">
              <div className="text-5xl animate-wiggle inline-block" aria-hidden="true">
                💗
              </div>
              <h3 className="font-display text-2xl text-[#3a2540]">
                Aplikasi tidak ditemukan
              </h3>
              <p className="text-sm sm:text-base font-semibold text-[#63486b] max-w-sm mx-auto">
                Belum ada hasil untuk &ldquo;{searchQuery}&rdquo;. Coba kata kunci lain atau lihat semua kategori ya kak!
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('all');
                }}
                className="sticker-btn-sm mt-2 inline-flex items-center gap-2 rounded-full bg-[#ffe26f] px-5 py-2.5 text-sm font-bold text-[#3a2540] cursor-pointer"
              >
                <span>Tampilkan Semua Aplikasi</span>
              </button>
            </div>
          ) : (
            <div className="mt-8 space-y-10 sm:space-y-12">
              {groupedSections.map((section) => (
                <CategoryShelf
                  key={section.id}
                  id={section.id}
                  label={section.label}
                  emoji={section.emoji}
                  tagline={section.tagline}
                  apps={section.apps}
                  layout={layout}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          )}
        </section>

        {/* Cara Order */}
        <HowToOrder />

        {/* Testimoni Telegram & Ulasan Bintang */}
        <TestimonialsSection />

        {/* Kontak & Sosial Media */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Cart Button + Drawer / Bottom Sheet */}
      <CartDrawer
        isOpen={isCartOpen}
        onOpen={() => setIsCartOpen(true)}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        twitterHandle={twitterHandle}
        onTwitterHandleChange={setTwitterHandle}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        cartButtonRef={cartButtonRef}
        isCartBouncing={isCartBouncing}
      />
    </div>
  );
}
