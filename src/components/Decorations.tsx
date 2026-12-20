import { useState } from 'react';
import { BACKGROUND_CONFIG } from '../config/siteConfig.js';

export interface FlyingStarData {
  id: number;
  startX: number;
  startY: number;
  dx: number;
  dy: number;
  color: string;
}

/**
 * Bintang 4 sudut sparkle SVG (ringan & tajam)
 */
export function SparkleSvg({
  className = '',
  color = '#FFE26F',
  stroke = '#3A2540',
}: {
  className?: string;
  color?: string;
  stroke?: string;
}) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path
        d="M20 2L24.5 15.5L38 20L24.5 24.5L20 38L15.5 24.5L2 20L15.5 15.5L20 2Z"
        fill={color}
        stroke={stroke}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Bintang 5 sudut lucu ala stiker kidcore
 */
export function CuteStarSvg({
  className = '',
  color = '#FFE26F',
  stroke = '#3A2540',
}: {
  className?: string;
  color?: string;
  stroke?: string;
}) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path
        d="M24 4.5l5.9 11.95 13.19 1.92-9.54 9.3 2.25 13.13L24 34.6l-11.8 6.2 2.25-13.13-9.54-9.3 13.19-1.92L24 4.5z"
        fill={color}
        stroke={stroke}
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <circle cx="19" cy="24" r="1.8" fill={stroke} />
      <circle cx="29" cy="24" r="1.8" fill={stroke} />
      <path
        d="M21.8 27.6c1.2 1.2 3.2 1.2 4.4 0"
        stroke={stroke}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Awan pastel gemas
 */
export function CloudSvg({ className = '', tint = '#FFFFFF' }: { className?: string; tint?: string }) {
  return (
    <svg viewBox="0 0 96 54" fill="none" className={className} aria-hidden="true">
      <path
        d="M22 46h52c10.5 0 18-7.2 18-16.2 0-8.2-6.1-14.9-14.4-16C74.8 6.7 67.2 2 58.2 2c-9.1 0-16.8 5.2-19.8 13-2-.7-4.2-1-6.5-1-10.3 0-18.8 7.6-19.7 17.5C6.5 32.5 2 37.3 2 43c0 1.7.4 3 1.2 3H22z"
        fill={tint}
        stroke="#3A2540"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Pita coquette / bow sticker SVG
 */
export function BowSvg({ className = '', color = '#EF3D8B' }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 64 44" fill="none" className={className} aria-hidden="true">
      <path
        d="M32 21C25 8 8 4 6 16c-1.5 9 9 13 26 7z"
        fill={color}
        stroke="#3A2540"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <path
        d="M32 21C39 8 56 4 58 16c1.5 9-9 13-26 7z"
        fill={color}
        stroke="#3A2540"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <path
        d="M27 24l-9 16 10-4 4 6M37 24l9 16-10-4-4 6"
        fill="#FFD6E8"
        stroke="#3A2540"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="22" r="6" fill="#FFE26F" stroke="#3A2540" strokeWidth="2.6" />
    </svg>
  );
}

/**
 * Kupu-kupu pastel lucu
 */
export function ButterflySvg({
  className = '',
  primary = '#61D0FF',
  secondary = '#FFD6E8',
}: {
  className?: string;
  primary?: string;
  secondary?: string;
}) {
  return (
    <svg viewBox="0 0 60 48" fill="none" className={className} aria-hidden="true">
      <path
        d="M28 24C19 7 4 6 4 19c0 8 9 13 20 8-7 5-8 14 0 16 6 2 8-6 6-14"
        fill={primary}
        stroke="#3A2540"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path
        d="M32 24C41 7 56 6 56 19c0 8-9 13-20 8 7 5 8 14 0 16-6 2-8-6-6-14"
        fill={primary}
        stroke="#3A2540"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <circle cx="15" cy="18" r="3.5" fill={secondary} />
      <circle cx="45" cy="18" r="3.5" fill={secondary} />
      <rect x="27.5" y="15" width="5" height="22" rx="2.5" fill="#3A2540" />
      <path
        d="M28 15c-2-5-5-8-8-8M32 15c2-5 5-8 8-8"
        stroke="#3A2540"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Pelangi pastel imut
 */
export function RainbowSvg({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 84 52" fill="none" className={className} aria-hidden="true">
      <path
        d="M10 44a32 32 0 0 1 64 0"
        stroke="#3A2540"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d="M10 44a32 32 0 0 1 64 0"
        stroke="#EF3D8B"
        strokeWidth="7.5"
        strokeLinecap="round"
      />
      <path
        d="M18 44a24 24 0 0 1 48 0"
        stroke="#FFE26F"
        strokeWidth="6.5"
        strokeLinecap="round"
      />
      <path
        d="M26 44a16 16 0 0 1 32 0"
        stroke="#B5ED79"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M34 44a8 8 0 0 1 16 0"
        stroke="#61D0FF"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Balon hati / pastel
 */
export function BalloonSvg({ className = '', color = '#FFB4D6' }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 44 68" fill="none" className={className} aria-hidden="true">
      <path
        d="M22 44c0 8-5 10-4 20"
        stroke="#3A2540"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <ellipse
        cx="22"
        cy="23"
        rx="16"
        ry="19"
        fill={color}
        stroke="#3A2540"
        strokeWidth="2.6"
      />
      <path
        d="M14 15c1.5-4 4-6 7-6"
        stroke="#FFFFFF"
        strokeWidth="2.8"
        strokeLinecap="round"
        opacity="0.9"
      />
      <path d="M18 42l4-4 4 4z" fill={color} stroke="#3A2540" strokeWidth="2.2" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Hati mini lucu
 */
export function HeartSvg({ className = '', color = '#EF3D8B' }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 36 34" fill="none" className={className} aria-hidden="true">
      <path
        d="M18 30.5C18 30.5 3.5 21.8 3.5 11.4 3.5 6.8 7.2 3.5 11.5 3.5c2.7 0 5.1 1.3 6.5 3.4 1.4-2.1 3.8-3.4 6.5-3.4 4.3 0 8 3.3 8 7.9 0 10.4-14.5 19.1-14.5 19.1z"
        fill={color}
        stroke="#3A2540"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Border scalloped SVG horizontal
 */
export function ScallopDivider({ color = '#FFFFFF' }: { color?: string }) {
  return (
    <div className="w-full overflow-hidden leading-none select-none" aria-hidden="true">
      <svg
        viewBox="0 0 1200 32"
        preserveAspectRatio="none"
        className="w-full h-5 sm:h-6 block"
      >
        <path
          d="M0,32 L0,16 Q20,0 40,16 Q60,32 80,16 Q100,0 120,16 Q140,32 160,16 Q180,0 200,16 Q220,32 240,16 Q260,0 280,16 Q300,32 320,16 Q340,0 360,16 Q380,32 400,16 Q420,0 440,16 Q460,32 480,16 Q500,0 520,16 Q540,32 560,16 Q580,0 600,16 Q620,32 640,16 Q660,0 680,16 Q700,32 720,16 Q740,0 760,16 Q780,32 800,16 Q820,0 840,16 Q860,32 880,16 Q900,0 920,16 Q940,32 960,16 Q980,0 1000,16 Q1020,32 1040,16 Q1060,0 1080,16 Q1100,32 1120,16 Q1140,0 1160,16 Q1180,32 1200,16 L1200,32 Z"
          fill={color}
        />
        <path
          d="M0,16 Q20,0 40,16 Q60,32 80,16 Q100,0 120,16 Q140,32 160,16 Q180,0 200,16 Q220,32 240,16 Q260,0 280,16 Q300,32 320,16 Q340,0 360,16 Q380,32 400,16 Q420,0 440,16 Q460,32 480,16 Q500,0 520,16 Q540,32 560,16 Q580,0 600,16 Q620,32 640,16 Q660,0 680,16 Q700,32 720,16 Q740,0 760,16 Q780,32 800,16 Q820,0 840,16 Q860,32 880,16 Q900,0 920,16 Q940,32 960,16 Q980,0 1000,16 Q1020,32 1040,16 Q1060,0 1080,16 Q1100,32 1120,16 Q1140,0 1160,16 Q1180,32 1200,16"
          fill="none"
          stroke="#3A2540"
          strokeWidth="2.4"
        />
      </svg>
    </div>
  );
}

/**
 * Layer Background Pastel Configurable + Bintang & Sparkle Melayang
 * Ganti gambar background cukup lewat BACKGROUND_CONFIG di src/config/siteConfig.js!
 */
export function DreamyBackground() {
  const [imgFailed, setImgFailed] = useState(false);
  const useImage = Boolean(BACKGROUND_CONFIG.imageUrl) && !imgFailed;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden="true">
      {/* Base pastel gradient */}
      <div
        className="absolute inset-0"
        style={{ background: BACKGROUND_CONFIG.fallbackGradient }}
      />

      {/* Configurable background image */}
      {useImage && (
        <img
          src={BACKGROUND_CONFIG.imageUrl}
          alt=""
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="absolute inset-0 w-full h-full object-cover"
          style={{
            objectPosition: BACKGROUND_CONFIG.imagePosition,
            transform: `scale(${BACKGROUND_CONFIG.imageScale})`,
            opacity: 0.88,
          }}
        />
      )}

      {/* Soft dreamy scrim + grid agar teks selalu jelas & kontras tinggi */}
      <div
        className="absolute inset-0 dreamy-grid"
        style={{
          backgroundColor: `rgba(255, 248, 252, ${BACKGROUND_CONFIG.overlayOpacity})`,
        }}
      />

      {/* Subtle pastel ribbon aura corners */}
      <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-[#ffb4d6]/30 blur-3xl" />
      <div className="absolute top-1/4 -right-24 w-96 h-96 rounded-full bg-[#61d0ff]/26 blur-3xl" />
      <div className="absolute bottom-10 left-1/4 w-80 h-80 rounded-full bg-[#ffe26f]/24 blur-3xl" />
      <div className="absolute -bottom-24 right-1/4 w-96 h-96 rounded-full bg-[#b5ed79]/24 blur-3xl" />

      {/* Animated twinkling stars & sparkles scattered lightly */}
      <SparkleSvg
        className="absolute top-[10%] left-[6%] w-6 h-6 animate-twinkle"
        color="#FFE26F"
      />
      <SparkleSvg
        className="absolute top-[22%] right-[8%] w-7 h-7 animate-twinkle [animation-delay:0.8s]"
        color="#FFFFFF"
      />
      <SparkleSvg
        className="absolute top-[48%] left-[4%] w-5 h-5 animate-twinkle [animation-delay:1.5s]"
        color="#61D0FF"
      />
      <SparkleSvg
        className="absolute top-[64%] right-[5%] w-6 h-6 animate-twinkle [animation-delay:0.4s]"
        color="#FF9EC9"
      />
      <SparkleSvg
        className="absolute bottom-[16%] left-[12%] w-6 h-6 animate-twinkle [animation-delay:1.9s]"
        color="#B5ED79"
      />
      <SparkleSvg
        className="absolute bottom-[24%] right-[16%] w-5 h-5 animate-twinkle [animation-delay:1.2s]"
        color="#FFE26F"
      />

      {/* Floating gentle clouds (hidden on narrow mobile to keep clean) */}
      <CloudSvg
        className="hidden sm:block absolute top-[14%] right-[3%] w-20 opacity-75 animate-float-drift"
        tint="#FFFFFF"
      />
      <CloudSvg
        className="hidden md:block absolute top-[58%] left-[2%] w-24 opacity-65 animate-float-slow [animation-delay:1.1s]"
        tint="#FFF7FB"
      />
    </div>
  );
}

/**
 * Animasi bintang terbang ke tombol keranjang setiap kali tambah item
 */
export function FlyingStarsLayer({ stars }: { stars: FlyingStarData[] }) {
  return (
    <div className="fixed inset-0 pointer-events-none z-[80]" aria-hidden="true">
      {stars.map((star) => (
        <div
          key={star.id}
          className="fixed animate-flying-star"
          style={
            {
              left: `${star.startX - 16}px`,
              top: `${star.startY - 16}px`,
              '--dx': `${star.dx}px`,
              '--dy': `${star.dy}px`,
            } as React.CSSProperties
          }
        >
          <SparkleSvg className="w-8 h-8 drop-shadow-md" color={star.color} />
        </div>
      ))}
    </div>
  );
}
