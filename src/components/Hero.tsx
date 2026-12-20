import { MessageCircle, ShoppingBag, Sparkles, ArrowDown } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig.js';
import {
  BalloonSvg,
  BowSvg,
  ButterflySvg,
  CuteStarSvg,
  HeartSvg,
  RainbowSvg,
  SparkleSvg,
} from './Decorations';

interface HeroProps {
  cartCount: number;
  onOpenCart: () => void;
}

const RIBBON_ITEMS = [
  '🧸 Aplikasi Premium Murah',
  '✨ Fast Respon & Ramah',
  '🩰 Streaming & Editing Lengkap',
  '💗 Music & AI Needs',
  '🫑 Checkout Otomatis WhatsApp',
  '🌟 Terpercaya @Kedai Jieyaeong',
];

export function Hero({ cartCount, onOpenCart }: HeroProps) {
  return (
    <header className="relative pt-4 sm:pt-5 pb-6 sm:pb-10">
      {/* Slim Top Navigation Bar (clean 3-zone) */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between gap-4 bg-white/85 backdrop-blur-md border-[2.5px] border-[#3a2540] rounded-full px-4 sm:px-6 py-2.5 shadow-[0_4px_0_rgba(58,37,64,0.16)]">
          <a
            href="#top"
            className="font-display text-lg sm:text-xl title-glitter-sm whitespace-nowrap shrink-0"
          >
            {SITE_CONFIG.storeName}
          </a>

          <nav
            aria-label="Navigasi utama"
            className="hidden md:flex items-center gap-6 text-sm font-bold text-[#3a2540]"
          >
            <a
              href="#pricelist"
              className="hover:text-[#ef3d8b] transition-colors whitespace-nowrap shrink-0"
            >
              Pricelist
            </a>
            <a
              href="#cara-order"
              className="hover:text-[#ef3d8b] transition-colors whitespace-nowrap shrink-0"
            >
              Cara Order
            </a>
            <a
              href="#testimoni"
              className="hover:text-[#ef3d8b] transition-colors whitespace-nowrap shrink-0"
            >
              Testi
            </a>
            <a
              href="#kontak"
              className="hover:text-[#ef3d8b] transition-colors whitespace-nowrap shrink-0"
            >
              Kontak
            </a>
          </nav>

          <button
            type="button"
            onClick={onOpenCart}
            className="sticker-btn-sm inline-flex items-center gap-2 rounded-full bg-[#ffd6e8] hover:bg-[#ffbddb] px-3.5 sm:px-4 py-1.5 text-sm font-bold text-[#3a2540] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ef3d8b] focus-visible:ring-offset-2"
            aria-label={`Buka keranjang (${cartCount} item)`}
          >
            <ShoppingBag className="w-4 h-4 text-[#ef3d8b]" />
            <span className="hidden sm:inline">Keranjang</span>
            <span className="inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 rounded-full bg-[#ef3d8b] text-white text-xs font-bold tabular-nums border border-[#3a2540]">
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      {/* Main Storefront Hero Card */}
      <div id="top" className="max-w-5xl mx-auto px-4 sm:px-6 mt-7 sm:mt-10">
        <div className="relative bg-white/88 backdrop-blur-md sticker-card px-5 sm:px-10 py-9 sm:py-14 text-center overflow-hidden">
          {/* Subtle halftone corners inspired by attached vibes reference */}
          <div
            className="absolute -top-6 -left-6 w-40 h-40 halftone-dots rounded-full opacity-70 pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute -bottom-8 -right-6 w-48 h-48 halftone-dots rounded-full opacity-70 pointer-events-none"
            aria-hidden="true"
          />

          {/* Floating cute SVG doodles inside hero */}
          <CuteStarSvg
            className="hidden sm:block absolute top-6 left-7 w-14 h-14 animate-float-slow pointer-events-none"
            color="#FFE26F"
          />
          <BowSvg
            className="hidden sm:block absolute top-5 right-8 w-16 h-12 animate-wiggle pointer-events-none"
            color="#FF8EC3"
          />
          <ButterflySvg
            className="hidden md:block absolute bottom-8 left-10 w-16 h-12 animate-butterfly pointer-events-none"
            primary="#61D0FF"
            secondary="#FFE26F"
          />
          <RainbowSvg className="hidden md:block absolute bottom-6 right-9 w-20 h-14 animate-float-drift pointer-events-none" />
          <BalloonSvg
            className="hidden lg:block absolute top-28 left-24 w-10 h-16 animate-float-drift [animation-delay:0.7s] pointer-events-none"
            color="#B5ED79"
          />
          <HeartSvg
            className="sm:hidden absolute top-4 left-4 w-7 h-7 animate-wiggle pointer-events-none"
            color="#FF8EC3"
          />
          <SparkleSvg
            className="sm:hidden absolute top-5 right-5 w-7 h-7 animate-twinkle pointer-events-none"
            color="#FFE26F"
          />

          {/* Cute browser-bar inspired tiny welcome strip (nod to attached vibes collage) */}
          <div className="relative z-10 inline-flex items-center gap-2 rounded-full bg-[#fffef3] border-2 border-[#3a2540] px-4 py-1 text-sm sm:text-base font-hand font-bold text-[#3a2540] shadow-[0_3px_0_rgba(58,37,64,0.16)] mb-5">
            <span aria-hidden="true">🧸</span>
            <span>Selamat datang di toko kesayangan kamu</span>
            <span aria-hidden="true">✨</span>
          </div>

          {/* Big chunky Bagel Fat One glitter title */}
          <div className="relative z-10 flex items-center justify-center gap-2 sm:gap-3">
            <SparkleSvg
              className="w-6 h-6 sm:w-9 sm:h-9 animate-twinkle shrink-0"
              color="#61D0FF"
            />
            <h1 className="font-display title-glitter text-[clamp(2.35rem,7.2vw,4.6rem)] leading-[1.08] tracking-wide [text-wrap:balance]">
              {SITE_CONFIG.storeName}
            </h1>
            <SparkleSvg
              className="w-6 h-6 sm:w-9 sm:h-9 animate-twinkle [animation-delay:0.9s] shrink-0"
              color="#FFE26F"
            />
          </div>

          {/* Cute tagline */}
          <p className="relative z-10 font-hand text-2xl sm:text-3xl font-bold text-[#63486b] mt-3 sm:mt-4 max-w-xl mx-auto">
            {SITE_CONFIG.tagline}
          </p>

          <p className="relative z-10 text-sm sm:text-base font-semibold text-[#5b4363] mt-2.5 max-w-lg mx-auto leading-relaxed">
            Streaming, editing, musik, sampai AI needs lengkap semua di sini. Tinggal pilih paket, masukkan keranjang, dan checkout otomatis ke WhatsApp kak!
          </p>

          {/* Primary CTAs */}
          <div className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 mt-7 sm:mt-8">
            <a
              href="#pricelist"
              className="sticker-btn w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#ef3d8b] hover:bg-[#dc2b79] text-white font-bold text-base px-7 py-3.5 min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ef3d8b] focus-visible:ring-offset-2"
            >
              <Sparkles className="w-5 h-5" />
              <span>Lihat Pricelist</span>
              <ArrowDown className="w-4 h-4" />
            </a>

            <a
              href={`${SITE_CONFIG.whatsappUrl}?text=${encodeURIComponent('Halo kak, aku mau tanya / order aplikasi premium di Kedai Jieyaeong 🧸✨')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="sticker-btn w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#b5ed79] hover:bg-[#a1e25f] text-[#21400e] font-bold text-base px-7 py-3.5 min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#65a30d] focus-visible:ring-offset-2"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Order via WhatsApp</span>
            </a>
          </div>

          {/* Cute emoji highlights as unboxed quiet line */}
          <div className="relative z-10 mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs sm:text-sm font-bold text-[#63486b]">
            <span>22 Aplikasi Lengkap</span>
            <span aria-hidden="true">·</span>
            <span>Mulai Rp 3.000</span>
            <span aria-hidden="true">·</span>
            <span>Format Order Otomatis</span>
          </div>
        </div>
      </div>

      {/* Playful moving pastel ribbon marquee */}
      <div className="mt-6 sm:mt-8 overflow-hidden border-y-[2.5px] border-[#3a2540] bg-gradient-to-r from-[#ffd6e8] via-[#fff3b0] to-[#d6f2ff] py-2.5 shadow-[0_3px_0_rgba(58,37,64,0.1)] select-none">
        <div className="flex w-max animate-marquee whitespace-nowrap">
          {[...RIBBON_ITEMS, ...RIBBON_ITEMS, ...RIBBON_ITEMS].map((item, idx) => (
            <span
              key={idx}
              className="mx-5 sm:mx-7 text-sm sm:text-base font-bold text-[#3a2540] inline-flex items-center gap-2"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </header>
  );
}
