/**
 * Konfigurasi utama Kedai Jieyaeong.
 * Edit file ini kalau mau ganti background gambar, nomor WhatsApp, atau link Twitter/X!
 */

export const SITE_CONFIG = {
  storeName: 'Kedai Jieyaeong',
  tagline: 'Aplikasi premium murah & terpercaya ✨',
  whatsappNumber: '6283897836249',
  whatsappUrl: 'https://wa.me/6283897836249',
  telegramHandle: '@testijieyaeong',
  telegramUrl: 'https://t.me/testijieyaeong',
  socials: [
    {
      label: '@.asmwlibrasi',
      handle: '@.asmwlibrasi',
      url: 'https://x.com/asmwlibrasi',
      note: 'Info stok & testimoni 🧸',
      tint: 'pink',
    },
    {
      label: '@.bernaung_',
      handle: '@.bernaung_',
      url: 'https://x.com/bernaung_',
      note: 'Update promo & restock 💗',
      tint: 'blue',
    },
  ],
};

/**
 * Konfigurasi Background Utama (SATU VARIABEL MUDAH DIGANTI)
 * - Ganti `imageUrl` dengan URL atau path gambar lain (misal "/images/bg-baru.jpg").
 * - Kosongkan `imageUrl: ""` kalau mau pakai gradasi pastel CSS murni + pola bintang/awan SVG.
 */
export const BACKGROUND_CONFIG = {
  imageUrl: '/assets/aistudio/background_3bb23243.jpeg',
  fallbackGradient:
    'linear-gradient(135deg, #ffe2f0 0%, #e4f3ff 36%, #fff9d6 68%, #e8f7d0 100%)',
  imagePosition: 'center 24%',
  imageScale: 1.08,
  overlayOpacity: 0.28,
};
