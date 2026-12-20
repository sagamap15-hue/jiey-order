/**
 * 22 ikon logo aplikasi bergaya rounded-square mirip logo asli (mengacu pada referensi ikon).
 * Semua pakai inline SVG tajam, ringan, dan bebas hotlink eksternal.
 */
interface AppLogoProps {
  appId: string;
  name: string;
  fallbackEmoji: string;
  sizeClass?: string;
}

export function AppLogo({
  appId,
  name,
  fallbackEmoji,
  sizeClass = 'w-12 h-12',
}: AppLogoProps) {
  const renderIcon = () => {
    switch (appId) {
      case 'netflix':
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <rect width="64" height="64" rx="16" fill="#0B0B0D" />
            <path d="M19 10h9v44h-9z" fill="#B80C18" />
            <path d="M36 10h9v44h-9z" fill="#B80C18" />
            <path d="M19 10h9l17 44h-9z" fill="#E50914" />
          </svg>
        );

      case 'vidio-platinum':
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <defs>
              <linearGradient id="vidioGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FF1B6B" />
                <stop offset="100%" stopColor="#E1084E" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" rx="16" fill="url(#vidioGrad)" />
            <path
              d="M17 24c4-6 10-4 12 4l4 15c2-6 5-12 10-16 4-3 7 1 5 6-3 7-11 17-16 17-4 0-6-3-8-10l-3-10c-1-3-3-3-4-2"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="6.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="44" cy="18" r="3.5" fill="#FFFFFF" />
          </svg>
        );

      case 'iqiyi':
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <rect width="64" height="64" rx="16" fill="#00C853" />
            <text
              x="32"
              y="38"
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily="Quicksand, Arial, sans-serif"
              fontWeight="800"
              fontSize="18"
              letterSpacing="-0.5"
            >
              iQIYI
            </text>
          </svg>
        );

      case 'viu':
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <rect width="64" height="64" rx="16" fill="#FFC400" />
            <text
              x="32"
              y="40"
              textAnchor="middle"
              fill="#1E1E1E"
              fontFamily="Quicksand, Arial, sans-serif"
              fontWeight="800"
              fontSize="24"
              letterSpacing="-1"
            >
              viu
            </text>
            <circle cx="31.5" cy="19" r="3.2" fill="#1E1E1E" />
          </svg>
        );

      case 'loklok':
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <defs>
              <linearGradient id="loklokGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#9C27FF" />
                <stop offset="55%" stopColor="#6200EA" />
                <stop offset="100%" stopColor="#2979FF" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" rx="16" fill="url(#loklokGrad)" />
            <text
              x="32"
              y="37"
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily="Quicksand, Arial, sans-serif"
              fontWeight="800"
              fontSize="13.5"
              letterSpacing="0.5"
            >
              LOKLOK
            </text>
          </svg>
        );

      case 'disney-plus':
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <defs>
              <linearGradient id="disneyGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#04192C" />
                <stop offset="100%" stopColor="#0B6D7A" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" rx="16" fill="url(#disneyGrad)" />
            <path
              d="M12 28C22 14 42 13 51 24"
              fill="none"
              stroke="#6CE5FF"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <text
              x="29"
              y="40"
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily="Georgia, serif"
              fontStyle="italic"
              fontWeight="700"
              fontSize="14"
            >
              Disney
            </text>
            <path d="M48 29v10M43 34h10" stroke="#6CE5FF" strokeWidth="2.8" strokeLinecap="round" />
          </svg>
        );

      case 'vision-plus':
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <defs>
              <linearGradient id="visionGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#0D1F2D" />
                <stop offset="100%" stopColor="#1B3B36" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" rx="16" fill="url(#visionGrad)" />
            <path
              d="M14 21l11 24 11-24"
              fill="none"
              stroke="#00E676"
              strokeWidth="6.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M44 21v20M34 31h20"
              stroke="#00E676"
              strokeWidth="5.5"
              strokeLinecap="round"
            />
          </svg>
        );

      case 'youtube':
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <rect width="64" height="64" rx="16" fill="#FFFFFF" />
            <rect x="8" y="16" width="48" height="32" rx="10" fill="#FF0000" />
            <path d="M27 24l15 8-15 8V24z" fill="#FFFFFF" />
          </svg>
        );

      case 'gagaoolala':
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <defs>
              <linearGradient id="gagaGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FF5252" />
                <stop offset="35%" stopColor="#FFD740" />
                <stop offset="70%" stopColor="#40C4FF" />
                <stop offset="100%" stopColor="#7C4DFF" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" rx="16" fill="#FFFFFF" />
            <circle cx="32" cy="32" r="21" fill="none" stroke="url(#gagaGrad)" strokeWidth="7" />
            <path d="M27 23l14 9-14 9V23z" fill="#FF4081" />
          </svg>
        );

      case 'youku':
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <rect width="64" height="64" rx="16" fill="#FFFFFF" />
            <path
              d="M21 17l20 12c3 1.8 3 5.2 0 7L21 48"
              fill="none"
              stroke="#00A1FF"
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M21 17l13 8"
              fill="none"
              stroke="#FF3366"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <text
              x="32"
              y="58"
              textAnchor="middle"
              fill="#00A1FF"
              fontFamily="Quicksand, Arial, sans-serif"
              fontWeight="800"
              fontSize="8.5"
              letterSpacing="0.6"
            >
              YOUKU
            </text>
          </svg>
        );

      case 'capcut':
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <rect width="64" height="64" rx="16" fill="#FFFFFF" />
            <path
              d="M11 20l42 20v6L11 26v-6z"
              fill="#111111"
            />
            <path
              d="M11 44l42-20v-6L11 38v6z"
              fill="#111111"
            />
            <rect x="11" y="18" width="26" height="5" rx="2" fill="#111111" />
            <rect x="11" y="41" width="26" height="5" rx="2" fill="#111111" />
          </svg>
        );

      case 'alight-motion':
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <rect width="64" height="64" rx="16" fill="#101B29" />
            <circle cx="32" cy="32" r="19" fill="none" stroke="#00F2C3" strokeWidth="4" />
            <path
              d="M17 34c6-12 15-12 20 0s12 8 12-4"
              fill="none"
              stroke="#00F2C3"
              strokeWidth="4.2"
              strokeLinecap="round"
            />
            <path
              d="M21 40c5-7 13-7 19 2"
              fill="none"
              stroke="#3B82F6"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </svg>
        );

      case 'scribd':
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <rect width="64" height="64" rx="16" fill="#0B8253" />
            <path
              d="M21 15h-7v34h7M43 15h7v34h-7"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text
              x="32"
              y="42"
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily="Georgia, serif"
              fontWeight="700"
              fontSize="28"
            >
              S
            </text>
          </svg>
        );

      case 'wink':
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <defs>
              <linearGradient id="winkGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FF5F6D" />
                <stop offset="100%" stopColor="#FF2E63" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" rx="16" fill="url(#winkGrad)" />
            <path
              d="M14 20l9 24 9-18 9 18 9-24"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        );

      case 'microsoft-365':
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <defs>
              <linearGradient id="msGrad1" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#00A4EF" />
                <stop offset="100%" stopColor="#7C4DFF" />
              </linearGradient>
              <linearGradient id="msGrad2" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0%" stopColor="#0078D4" />
                <stop offset="100%" stopColor="#50E6FF" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" rx="16" fill="#FFFFFF" />
            <path
              d="M32 10L14 24v16l18 10 18-10V24L32 10zm0 11l9 7-9 5-9-5 9-7z"
              fill="url(#msGrad1)"
            />
            <path
              d="M14 40l18-10 18 10-18 10-18-10z"
              fill="url(#msGrad2)"
              opacity="0.88"
            />
            <text
              x="32"
              y="58"
              textAnchor="middle"
              fill="#0078D4"
              fontFamily="Quicksand, Arial, sans-serif"
              fontWeight="800"
              fontSize="8.5"
            >
              M365
            </text>
          </svg>
        );

      case 'i-love-pdf':
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <rect width="64" height="64" rx="16" fill="#FFFFFF" />
            <text
              x="21"
              y="28"
              textAnchor="middle"
              fill="#1E1E1E"
              fontFamily="Quicksand, Arial, sans-serif"
              fontWeight="800"
              fontSize="16"
            >
              I
            </text>
            <path
              d="M39 29s-9-5.3-9-11.1c0-3 2.3-5.2 5-5.2 1.7 0 3.2.8 4 2.1.8-1.3 2.3-2.1 4-2.1 2.7 0 5 2.2 5 5.2C48 23.7 39 29 39 29z"
              fill="#E53935"
            />
            <text
              x="32"
              y="50"
              textAnchor="middle"
              fill="#1E1E1E"
              fontFamily="Quicksand, Arial, sans-serif"
              fontWeight="800"
              fontSize="19"
              letterSpacing="0.5"
            >
              PDF
            </text>
          </svg>
        );

      case 'canva':
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <defs>
              <linearGradient id="canvaGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#00C4CC" />
                <stop offset="55%" stopColor="#2680EB" />
                <stop offset="100%" stopColor="#7D2AE8" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" rx="16" fill="url(#canvaGrad)" />
            <text
              x="32"
              y="39"
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily="Georgia, serif"
              fontStyle="italic"
              fontWeight="700"
              fontSize="17"
            >
              Canva
            </text>
          </svg>
        );

      case 'meitu':
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <defs>
              <linearGradient id="meituGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FF75B5" />
                <stop offset="100%" stopColor="#FF2D78" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" rx="16" fill="url(#meituGrad)" />
            <text
              x="32"
              y="40"
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily="Quicksand, Arial, sans-serif"
              fontWeight="800"
              fontSize="17"
              letterSpacing="0.5"
            >
              meitu
            </text>
          </svg>
        );

      case 'spotify':
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <rect width="64" height="64" rx="16" fill="#0B0E11" />
            <circle cx="32" cy="32" r="21" fill="#1ED760" />
            <path
              d="M20 25c8-2.4 17.5-1.8 25 2.4M22 33c6.8-1.9 14.5-1.3 20.5 2M24 40.5c5.4-1.3 11.4-.8 16 1.8"
              fill="none"
              stroke="#0B0E11"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>
        );

      case 'apple-music':
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <defs>
              <linearGradient id="appleGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FB5C74" />
                <stop offset="100%" stopColor="#FA233B" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" rx="16" fill="url(#appleGrad)" />
            <path
              d="M25 43V21l20-4v22"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="4.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path d="M25 26l20-4" stroke="#FFFFFF" strokeWidth="4.2" />
            <ellipse cx="20.5" cy="43" rx="5.5" ry="4.5" fill="#FFFFFF" />
            <ellipse cx="40.5" cy="39" rx="5.5" ry="4.5" fill="#FFFFFF" />
          </svg>
        );

      case 'chatgpt':
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <rect width="64" height="64" rx="16" fill="#FFFFFF" />
            <g
              transform="translate(32 32)"
              fill="none"
              stroke="#141414"
              strokeWidth="3.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {[0, 60, 120, 180, 240, 300].map((deg) => (
                <path
                  key={deg}
                  transform={`rotate(${deg})`}
                  d="M0-18c6-1 10 3 10 8v9L1 4"
                />
              ))}
            </g>
          </svg>
        );

      case 'gemini':
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <defs>
              <linearGradient id="geminiGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#4285F4" />
                <stop offset="45%" stopColor="#9B72CB" />
                <stop offset="100%" stopColor="#FF5277" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" rx="16" fill="#FFFFFF" />
            <path
              d="M32 8c2 14 10 22 24 24-14 2-22 10-24 24-2-14-10-22-24-24 14-2 22-10 24-24z"
              fill="url(#geminiGrad)"
            />
          </svg>
        );

      default:
        return (
          <div className="w-full h-full rounded-2xl bg-white flex items-center justify-center text-2xl">
            {fallbackEmoji}
          </div>
        );
    }
  };

  return (
    <div
      className={`${sizeClass} rounded-2xl border-2 border-[#3a2540] shadow-[0_3px_0_rgba(58,37,64,0.22)] overflow-hidden shrink-0 bg-white`}
      title={name}
    >
      {renderIcon()}
    </div>
  );
}
