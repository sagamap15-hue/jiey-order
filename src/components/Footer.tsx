import { SITE_CONFIG } from '../config/siteConfig.js';
import { ScallopDivider, SparkleSvg } from './Decorations';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-4">
      <ScallopDivider color="#FFFFFF" />
      <div className="bg-white pb-24 sm:pb-12 pt-5 px-4 text-center">
        <div className="max-w-4xl mx-auto flex flex-col items-center gap-2">
          <div className="flex items-center justify-center gap-2.5">
            <SparkleSvg className="w-5 h-5 animate-twinkle" color="#FFE26F" />
            <span className="font-display text-xl title-glitter-sm">
              {SITE_CONFIG.storeName}
            </span>
            <SparkleSvg className="w-5 h-5 animate-twinkle [animation-delay:0.8s]" color="#61D0FF" />
          </div>

          <p className="font-hand text-lg font-bold text-[#63486b]">
            © {year} {SITE_CONFIG.storeName} — Makasih sudah mampir kak 🧸🩰💗🫑
          </p>

          <p className="text-xs font-semibold text-[#8a6d94]">
            Harga dapat berubah sewaktu-waktu · Item bertanda &ldquo;Tanya admin&rdquo; bisa langsung chat WhatsApp ya!
          </p>
        </div>
      </div>
    </footer>
  );
}
