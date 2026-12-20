import { ExternalLink, MessageCircle, Send } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig.js';
import { ButterflySvg, HeartSvg, SparkleSvg } from './Decorations';

function XLogoIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function ContactSection() {
  return (
    <section id="kontak" className="max-w-6xl mx-auto px-4 sm:px-6 pt-14 sm:pt-16 pb-16">
      <div className="relative bg-white/90 backdrop-blur-md sticker-card px-5 sm:px-10 py-9 sm:py-11 text-center overflow-hidden">
        <ButterflySvg
          className="hidden sm:block absolute top-5 left-6 w-14 h-11 animate-butterfly pointer-events-none"
          primary="#FF9EC9"
          secondary="#FFE26F"
        />
        <HeartSvg
          className="hidden sm:block absolute bottom-5 right-7 w-10 h-10 animate-float-slow pointer-events-none"
          color="#61D0FF"
        />

        <div className="inline-flex items-center gap-2 font-hand text-xl sm:text-2xl font-bold text-[#0c4a6e]">
          <SparkleSvg className="w-5 h-5 animate-twinkle" color="#61D0FF" />
          <span>Yuk ngobrol sama admin!</span>
          <SparkleSvg className="w-5 h-5 animate-twinkle [animation-delay:0.6s]" color="#FFE26F" />
        </div>

        <h2 className="font-display text-3xl sm:text-4xl title-glitter-sm mt-1">
          Kontak &amp; Sosial Media
        </h2>

        <p className="text-sm sm:text-base font-semibold text-[#5b4363] mt-2.5 max-w-md mx-auto">
          Mau tanya stok, cek testimoni, atau langsung order? Hubungi admin lewat WhatsApp, Telegram, atau Twitter/X ya kak 🧸
        </p>

        <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 max-w-5xl mx-auto">
          {/* WhatsApp */}
          <a
            href={`${SITE_CONFIG.whatsappUrl}?text=${encodeURIComponent('Halo kak admin Kedai Jieyaeong, aku mau tanya-tanya dong 🧸✨')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="sticker-btn rounded-3xl grad-green px-5 py-4 flex flex-col items-center justify-center gap-1 text-[#21400e] min-h-[96px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#65a30d]"
          >
            <div className="inline-flex items-center gap-2 font-bold text-base">
              <MessageCircle className="w-5 h-5" />
              <span>WhatsApp</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-70" />
            </div>
            <span className="font-hand text-base font-bold text-[#2d5a11]">
              Chat order cepat 🫑
            </span>
          </a>

          {/* Telegram Testi */}
          <a
            href={SITE_CONFIG.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="sticker-btn rounded-3xl grad-yellow px-5 py-4 flex flex-col items-center justify-center gap-1 text-[#3a2540] min-h-[96px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308]"
          >
            <div className="inline-flex items-center gap-2 font-bold text-base">
              <Send className="w-4 h-4 text-[#0088cc]" />
              <span>Testi Telegram</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-70" />
            </div>
            <span className="font-hand text-base font-bold text-[#5e3d02]">
              {SITE_CONFIG.telegramHandle} 🌟
            </span>
          </a>

          {/* Twitter/X links (@.asmwlibrasi & @.bernaung_) */}
          {SITE_CONFIG.socials.map((soc) => {
            const isPink = soc.tint === 'pink';
            return (
              <a
                key={soc.handle}
                href={soc.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`sticker-btn rounded-3xl px-5 py-4 flex flex-col items-center justify-center gap-1 text-[#3a2540] min-h-[96px] focus-visible:outline-none focus-visible:ring-2 ${
                  isPink
                    ? 'grad-pink-soft focus-visible:ring-[#ef3d8b]'
                    : 'grad-blue focus-visible:ring-[#0ea5e9]'
                }`}
              >
                <div className="inline-flex items-center gap-2 font-bold text-base">
                  <XLogoIcon className="w-4 h-4 shrink-0" />
                  <span>{soc.label}</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                </div>
                <span className="font-hand text-base font-bold text-[#3a2540]/80">
                  {soc.note}
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
