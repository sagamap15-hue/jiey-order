import { Heart, MessageCircle, Star } from 'lucide-react';
import {
  ACCENT_STYLES,
  buildWhatsAppInquiryUrl,
  formatRupiah,
  type AccentKey,
  type PriceItem,
} from '../utils/format';

interface PriceRowProps {
  appName: string;
  planType: string;
  item: PriceItem;
  accent: AccentKey;
  extraPrice?: number;
  addonLabel?: string;
  useHeartIcon?: boolean;
  onAddToCart: (e: React.MouseEvent<HTMLButtonElement>, effectivePrice: number) => void;
}

export function PriceRow({
  appName,
  planType,
  item,
  accent,
  extraPrice = 0,
  addonLabel,
  useHeartIcon = false,
  onAddToCart,
}: PriceRowProps) {
  const styles = ACCENT_STYLES[accent];

  // Item bertanda MENYUSUL -> tampilkan "Tanya admin" + tombol chat WhatsApp
  if (item.pending || item.price === null) {
    const waUrl = buildWhatsAppInquiryUrl(appName, planType, item.duration);
    return (
      <div className="flex items-center justify-between gap-2.5 py-2.5 px-3 rounded-2xl bg-[#fff8fc] border-[1.8px] border-dashed border-[#3a2540]/45">
        <div className="min-w-0">
          <p className="text-sm font-bold text-[#3a2540] leading-snug">{item.duration}</p>
          <p className="font-hand text-base font-bold text-[#9d174d] leading-tight">
            {item.inquiryLabel || 'Tanya admin'}
          </p>
        </div>

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="sticker-btn-sm inline-flex items-center gap-1.5 rounded-full bg-[#e8f7d0] hover:bg-[#d2f4a8] text-[#21400e] px-3 py-1.5 text-xs font-bold whitespace-nowrap shrink-0 min-h-[36px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#65a30d]"
          aria-label={`Tanya admin lewat WhatsApp untuk ${appName} ${planType} ${item.duration}`}
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span>Tanya admin</span>
        </a>
      </div>
    );
  }

  const effectivePrice = item.price + extraPrice;

  return (
    <div className="flex items-center justify-between gap-2.5 py-2 px-3 rounded-2xl bg-white hover:bg-[#fff9fc] border-[1.8px] border-[#3a2540]/14 hover:border-[#3a2540]/40 transition-colors">
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <span className="text-sm font-bold text-[#3a2540]">{item.duration}</span>
          {addonLabel && (
            <span className="text-[11px] font-bold text-[#831843]">
              +{addonLabel}
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2.5 shrink-0">
        <span className="text-sm sm:text-[15px] font-bold text-[#3a2540] tabular-nums whitespace-nowrap">
          {formatRupiah(effectivePrice)}
        </span>

        <button
          type="button"
          onClick={(e) => onAddToCart(e, effectivePrice)}
          className={`sticker-btn-sm inline-flex items-center gap-1 rounded-full px-2.5 sm:px-3 py-1.5 text-xs font-bold whitespace-nowrap shrink-0 min-h-[36px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 ${styles.btnBg} ${styles.btnHover} ${styles.ring}`}
          aria-label={`Tambah ${appName} ${planType} ${item.duration}${addonLabel ? ` dengan ${addonLabel}` : ''} ke keranjang seharga ${formatRupiah(effectivePrice)}`}
        >
          {useHeartIcon ? (
            <Heart className="w-3.5 h-3.5 fill-current" />
          ) : (
            <Star className="w-3.5 h-3.5 fill-current" />
          )}
          <span className="hidden min-[390px]:inline">+ Keranjang</span>
          <span className="min-[390px]:hidden">+</span>
        </button>
      </div>
    </div>
  );
}
