import { SITE_CONFIG } from '../config/siteConfig.js';

export type AccentKey = 'pink' | 'blue' | 'yellow' | 'green';

export interface PriceItem {
  duration: string;
  price: number | null;
  pending?: boolean;
  inquiryLabel?: string;
}

export interface PlanGroup {
  type: string;
  note?: string;
  items: PriceItem[];
}

export interface AppAddon {
  id: string;
  label: string;
  price: number;
  applyToPlan?: string;
}

export interface PricelistApp {
  id: string;
  name: string;
  category: string;
  emoji: string;
  accent: AccentKey;
  addon?: AppAddon;
  plans: PlanGroup[];
}

export interface CartItem {
  key: string;
  appId: string;
  appName: string;
  planType: string;
  duration: string;
  unitPrice: number;
  quantity: number;
  addonLabel?: string;
}

/**
 * Format angka menjadi Rupiah rapi dengan titik ribuan (contoh: Rp 18.000)
 */
export function formatRupiah(amount: number): string {
  return `Rp ${amount.toLocaleString('id-ID')}`;
}

/**
 * Format nama aplikasi dari ALL CAPS menjadi Title Case yang manis saat masuk pesan WA.
 * Contoh: "VIDIO PLATINUM" -> "Vidio Platinum", "IQIYI" -> "iQIYI"
 */
const DISPLAY_NAME_OVERRIDES: Record<string, string> = {
  IQIYI: 'iQIYI',
  VIU: 'Viu',
  'I LOVE PDF': 'I Love PDF',
  CHATGPT: 'ChatGPT',
  'DISNEY+': 'Disney+',
  'VISION+': 'Vision+',
  GAGAOOLALA: 'GagaOOLala',
};

export function formatAppDisplayName(rawName: string): string {
  if (DISPLAY_NAME_OVERRIDES[rawName]) {
    return DISPLAY_NAME_OVERRIDES[rawName];
  }
  return rawName
    .toLowerCase()
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

/**
 * Buat teks pesan order WhatsApp yang rapi beserta permintaan info payment
 */
export function buildWhatsAppOrderMessage(items: CartItem[], twitterHandle: string): string {
  const total = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const lines = ['Halo kak, aku mau order 🧸'];

  items.forEach((item, index) => {
    const addonSuffix = item.addonLabel ? ` + ${item.addonLabel}` : '';
    const lineTotal = item.unitPrice * item.quantity;
    lines.push(
      `${index + 1}. ${formatAppDisplayName(item.appName)} – ${item.planType}${addonSuffix} – ${item.duration} x${item.quantity} = ${formatRupiah(lineTotal)}`
    );
  });

  lines.push(`Total: ${formatRupiah(total)}`);

  const trimmedHandle = twitterHandle.trim();
  lines.push(`Nama Twitter/X aku: ${trimmedHandle || '-'}`);
  lines.push('');
  lines.push('Boleh minta informasi payment-nya ya kak ⭐️🩷🙌🏻');

  return lines.join('\n');
}

/**
 * Buat URL WhatsApp otomatis dengan format pesan order yang rapi
 */
export function buildWhatsAppOrderUrl(items: CartItem[], twitterHandle: string): string {
  return `${SITE_CONFIG.whatsappUrl}?text=${encodeURIComponent(
    buildWhatsAppOrderMessage(items, twitterHandle)
  )}`;
}

/**
 * Buat URL WhatsApp untuk menanyakan harga item bertanda MENYUSUL
 */
export function buildWhatsAppInquiryUrl(appName: string, planType: string, duration: string): string {
  const message = `Halo kak, aku mau tanya harga untuk ${formatAppDisplayName(appName)} – ${planType} (${duration}) ✨`;
  return `${SITE_CONFIG.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

/**
 * Preset warna pastel per aksen (kontras teks >= 4.5:1)
 */
export const ACCENT_STYLES: Record<
  AccentKey,
  {
    headerGrad: string;
    tabActiveBg: string;
    softBg: string;
    badgeBg: string;
    badgeText: string;
    btnBg: string;
    btnHover: string;
    ring: string;
    shadowTint: string;
  }
> = {
  pink: {
    headerGrad: 'from-[#ffffff] via-[#ffd9ea] to-[#ff9ec9]',
    tabActiveBg: 'bg-[#ef3d8b] text-white',
    softBg: 'bg-[#fff2f8]',
    badgeBg: 'bg-[#ffd6e8]',
    badgeText: 'text-[#831843]',
    btnBg: 'bg-[#ef3d8b] text-white',
    btnHover: 'hover:bg-[#d92677]',
    ring: 'focus-visible:ring-[#ef3d8b]',
    shadowTint: 'shadow-[0_6px_0_rgba(239,61,139,0.28)]',
  },
  blue: {
    headerGrad: 'from-[#e0e8fa] via-[#c7ebff] to-[#61d0ff]',
    tabActiveBg: 'bg-[#61d0ff] text-[#173042]',
    softBg: 'bg-[#f0f9ff]',
    badgeBg: 'bg-[#d6f2ff]',
    badgeText: 'text-[#0c4a6e]',
    btnBg: 'bg-[#61d0ff] text-[#1a2f3d]',
    btnHover: 'hover:bg-[#41c1f7]',
    ring: 'focus-visible:ring-[#0ea5e9]',
    shadowTint: 'shadow-[0_6px_0_rgba(97,208,255,0.42)]',
  },
  green: {
    headerGrad: 'from-[#f4fce6] via-[#e8f7d0] to-[#b5ed79]',
    tabActiveBg: 'bg-[#b5ed79] text-[#21400e]',
    softBg: 'bg-[#f4fce8]',
    badgeBg: 'bg-[#e1f7c4]',
    badgeText: 'text-[#274d11]',
    btnBg: 'bg-[#b5ed79] text-[#21400e]',
    btnHover: 'hover:bg-[#a0e05e]',
    ring: 'focus-visible:ring-[#65a30d]',
    shadowTint: 'shadow-[0_6px_0_rgba(142,209,75,0.38)]',
  },
  yellow: {
    headerGrad: 'from-[#fffef3] via-[#fff4ba] to-[#ffe26f]',
    tabActiveBg: 'bg-[#ffe26f] text-[#452e03]',
    softBg: 'bg-[#fffcef]',
    badgeBg: 'bg-[#fff1b5]',
    badgeText: 'text-[#5e3d02]',
    btnBg: 'bg-[#ffe26f] text-[#3a2540]',
    btnHover: 'hover:bg-[#ffd63f]',
    ring: 'focus-visible:ring-[#eab308]',
    shadowTint: 'shadow-[0_6px_0_rgba(234,193,56,0.4)]',
  },
};
