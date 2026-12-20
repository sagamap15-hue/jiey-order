/**
 * Data Pricelist Kedai Jieyaeong
 * -------------------------------------------------
 * Struktur:
 * - CATEGORIES: daftar tab kategori warna-warni
 * - PRICELIST: array aplikasi dengan:
 *   - id, name, category, emoji, accent ('pink' | 'blue' | 'yellow' | 'green')
 *   - addon (opsional, khusus Canva Member: "Tambah Designer (+Rp 2.000)")
 *   - plans: [{ type, note?, items: [{ duration, price, pending?, inquiryLabel? }] }]
 *
 * Untuk item yang harganya belum keluar (MENYUSUL):
 *   set `price: null, pending: true` — otomatis tampil "Tanya admin" dan tidak masuk keranjang.
 */

export const CATEGORIES = [
  {
    id: 'all',
    label: 'Semua',
    emoji: '🌟',
    accent: 'pink',
    tagline: 'Semua aplikasi gemas ada di sini!',
  },
  {
    id: 'streaming',
    label: 'Streaming',
    emoji: '🧸',
    accent: 'pink',
    tagline: 'Nonton film, drakor & series sepuasnya',
  },
  {
    id: 'editing',
    label: 'Editing Apps',
    emoji: '🩰',
    accent: 'blue',
    tagline: 'Bikin konten estetik & kerja makin sat-set',
  },
  {
    id: 'music',
    label: 'Music Apps',
    emoji: '💗',
    accent: 'green',
    tagline: 'Dengerin lagu favorit bebas iklan',
  },
  {
    id: 'ai',
    label: 'AI Needs Etc',
    emoji: '🫑',
    accent: 'yellow',
    tagline: 'Teman pintar buat tugas, riset & ide',
  },
];

export const PRICELIST = [
  // ===================== STREAMING =====================
  {
    id: 'netflix',
    name: 'NETFLIX',
    category: 'streaming',
    emoji: '🍿',
    accent: 'pink',
    plans: [
      {
        type: '1P1U',
        items: [
          { duration: '1 Hari', price: 6000 },
          { duration: '2 Hari', price: 10000 },
          { duration: '3 Hari', price: 12000 },
          { duration: '5 Hari', price: 15000 },
          { duration: '7 Hari', price: 18000 },
          { duration: '1 Bulan', price: 45000 },
        ],
      },
      {
        type: '1P2U',
        items: [
          { duration: '1 Hari', price: 5000 },
          { duration: '3 Hari', price: 8000 },
          { duration: '5 Hari', price: 12000 },
          { duration: '7 Hari', price: 15000 },
          { duration: '1 Bulan', price: 30000 },
        ],
      },
      {
        type: 'Semi Private',
        items: [{ duration: '1 Bulan', price: 55000 }],
      },
      {
        type: 'Private',
        items: [
          { duration: '1 Bulan (RVISA)', price: 180000 },
          { duration: '1 Bulan (LEGAL)', price: 200000 },
        ],
      },
    ],
  },
  {
    id: 'vidio-platinum',
    name: 'VIDIO PLATINUM',
    category: 'streaming',
    emoji: '🎬',
    accent: 'blue',
    plans: [
      {
        type: 'Sharing Mobile',
        items: [
          { duration: '1 Hari', price: 7000 },
          { duration: '3 Hari', price: 13000 },
          { duration: '7 Hari', price: 18000 },
          { duration: '1 Bulan', price: 32000 },
        ],
      },
      {
        type: 'Sharing All Device',
        items: [
          { duration: '1 Hari', price: 12000 },
          { duration: '3 Hari', price: 17000 },
          { duration: '7 Hari', price: 21000 },
          { duration: '1 Bulan', price: 36000 },
        ],
      },
      {
        type: 'Private Mobile',
        items: [
          { duration: '1 Hari', price: 10000 },
          { duration: '3 Hari', price: 15000 },
          { duration: '7 Hari', price: 25000 },
          { duration: '1 Bulan', price: 45000 },
        ],
      },
      {
        type: 'Private All Device',
        items: [
          { duration: '1 Hari', price: 12000 },
          { duration: '3 Hari', price: 19000 },
          { duration: '7 Hari', price: 26000 },
          { duration: '1 Bulan', price: 56000 },
        ],
      },
    ],
  },
  {
    id: 'iqiyi',
    name: 'IQIYI',
    category: 'streaming',
    emoji: '🍈',
    accent: 'green',
    plans: [
      {
        type: 'Standard',
        items: [
          { duration: '1 Hari', price: 4000 },
          { duration: '3 Hari', price: 8000 },
          { duration: '7 Hari', price: 13000 },
          { duration: '1 Bulan', price: 17000 },
        ],
      },
      {
        type: 'Premium',
        items: [
          { duration: '1 Hari', price: 4000 },
          { duration: '3 Hari', price: 8000 },
          { duration: '7 Hari', price: 15000 },
          { duration: '1 Bulan', price: 25000 },
        ],
      },
      {
        type: 'Premium Anlim',
        items: [{ duration: '1 Bulan', price: 27000 }],
      },
      {
        type: 'Private Standard',
        items: [
          {
            duration: 'Info harga & durasi',
            price: null,
            pending: true,
            inquiryLabel: 'Tanya admin',
          },
        ],
      },
    ],
  },
  {
    id: 'viu',
    name: 'VIU',
    category: 'streaming',
    emoji: '🌻',
    accent: 'yellow',
    plans: [
      {
        type: 'Harian / Private Biasa',
        items: [
          { duration: '1 Hari', price: 3000 },
          { duration: '2 Hari', price: 4000 },
          { duration: '3 Hari', price: 5000 },
          { duration: '5 Hari', price: 8000 },
          { duration: '7 Hari', price: 10000 },
          { duration: '14 Hari', price: 15000 },
          { duration: '1 Bulan', price: 10000 },
          { duration: '2 Bulan', price: 15000 },
          { duration: '3 Bulan', price: 20000 },
          { duration: '6 Bulan', price: 30000 },
        ],
      },
      {
        type: 'Private Antilimit',
        items: [{ duration: '1 Tahun', price: 50000 }],
      },
    ],
  },
  {
    id: 'loklok',
    name: 'LOKLOK',
    category: 'streaming',
    emoji: '📺',
    accent: 'pink',
    plans: [
      {
        type: 'Sharing Basic 3U',
        items: [
          { duration: '1 Hari', price: 5000 },
          { duration: '3 Hari', price: 8000 },
          { duration: '5 Hari', price: 12000 },
          { duration: '7 Hari', price: 15000 },
          { duration: '1 Bulan', price: 28000 },
        ],
      },
      {
        type: 'Sharing Basic 4U',
        items: [{ duration: '1 Bulan', price: 25000 }],
      },
      {
        type: 'Priv Sharing Standard (Support TV)',
        items: [{ duration: '1 Bulan', price: 32000 }],
      },
      {
        type: 'Private Basic',
        items: [{ duration: '1 Bulan', price: 65000 }],
      },
    ],
  },
  {
    id: 'disney-plus',
    name: 'DISNEY+',
    category: 'streaming',
    emoji: '🏰',
    accent: 'blue',
    plans: [
      {
        type: 'Sharing 6U',
        items: [
          { duration: '1 Hari', price: 7000 },
          { duration: '3 Hari', price: 12000 },
          { duration: '5 Hari', price: 15000 },
          { duration: '7 Hari', price: 20000 },
          { duration: '1 Bulan', price: 38000 },
        ],
      },
      {
        type: 'Sharing 3U Anlim',
        items: [
          { duration: '1 Hari', price: 10000 },
          { duration: '3 Hari', price: 15000 },
          { duration: '7 Hari', price: 25000 },
          { duration: '1 Bulan', price: 61000 },
        ],
      },
    ],
  },
  {
    id: 'vision-plus',
    name: 'VISION+',
    category: 'streaming',
    emoji: '📡',
    accent: 'green',
    plans: [
      {
        type: 'Sharing PayTV',
        items: [
          { duration: '7 Hari', price: 15000 },
          { duration: '1 Bulan', price: 23000 },
        ],
      },
      {
        type: 'Private PayTV',
        items: [
          { duration: '1 Hari', price: 7000 },
          { duration: '3 Hari', price: 12000 },
          { duration: '7 Hari', price: 25000 },
          { duration: '1 Bulan', price: 37000 },
        ],
      },
    ],
  },
  {
    id: 'youtube',
    name: 'YOUTUBE',
    category: 'streaming',
    emoji: '▶️',
    accent: 'pink',
    plans: [
      {
        type: 'Famplan',
        items: [
          { duration: '1 Bulan', price: 12000 },
          { duration: '2 Bulan', price: 20000 },
          { duration: '3 Bulan', price: 28000 },
        ],
      },
      {
        type: 'Indplan',
        items: [
          { duration: '1 Bulan', price: 30000 },
          { duration: '3 Bulan', price: 65000 },
        ],
      },
      {
        type: 'Mixplan',
        items: [{ duration: '3 Bulan', price: 48000 }],
      },
    ],
  },
  {
    id: 'gagaoolala',
    name: 'GAGAOOLALA',
    category: 'streaming',
    emoji: '🌈',
    accent: 'yellow',
    plans: [
      {
        type: 'Standard',
        items: [{ duration: '1 Bulan', price: 20000 }],
      },
    ],
  },
  {
    id: 'youku',
    name: 'YOUKU',
    category: 'streaming',
    emoji: '🐼',
    accent: 'blue',
    plans: [
      {
        type: 'Sharing 5U',
        items: [{ duration: '1 Bulan', price: 15000 }],
      },
      {
        type: 'Private',
        items: [{ duration: '1 Bulan', price: 40000 }],
      },
    ],
  },

  // ===================== EDITING APPS =====================
  {
    id: 'capcut',
    name: 'CAPCUT',
    category: 'editing',
    emoji: '✂️',
    accent: 'blue',
    plans: [
      {
        type: 'Sharing (3U / 2U)',
        items: [
          { duration: '1 Hari', price: 9000 },
          { duration: '3 Hari', price: 13000 },
          { duration: '5 Hari', price: 15000 },
          { duration: '7 Hari', price: 20000 },
          { duration: '1 Bulan', price: 55000 },
        ],
      },
      {
        type: 'Private',
        items: [
          { duration: '1 Hari', price: 13000 },
          { duration: '3 Hari', price: 18000 },
          { duration: '5 Hari', price: 20000 },
          { duration: '7 Hari', price: 25000 },
          { duration: '1 Bulan', price: 70000 },
        ],
      },
    ],
  },
  {
    id: 'alight-motion',
    name: 'ALIGHT MOTION',
    category: 'editing',
    emoji: '🎞️',
    accent: 'green',
    plans: [
      {
        type: 'Sharing',
        items: [
          { duration: '1 Bulan', price: 12000 },
          { duration: '3 Bulan', price: 15000 },
          { duration: '6 Bulan', price: 18000 },
          { duration: '1 Tahun', price: 25000 },
        ],
      },
      {
        type: 'Private',
        items: [
          { duration: '1 Bulan', price: 30000 },
          { duration: '3 Bulan', price: 35000 },
          { duration: '6 Bulan', price: 40000 },
          { duration: '1 Tahun', price: 45000 },
        ],
      },
    ],
  },
  {
    id: 'scribd',
    name: 'SCRIBD',
    category: 'editing',
    emoji: '📚',
    accent: 'yellow',
    plans: [
      {
        type: 'Sharing',
        items: [{ duration: '1 Bulan', price: 15000 }],
      },
      {
        type: 'Private',
        items: [{ duration: '1 Bulan', price: 35000 }],
      },
    ],
  },
  {
    id: 'wink',
    name: 'WINK',
    category: 'editing',
    emoji: '😉',
    accent: 'pink',
    plans: [
      {
        type: 'Sharing',
        items: [{ duration: '7 Hari', price: 15000 }],
      },
      {
        type: 'Private',
        items: [{ duration: '7 Hari', price: 25000 }],
      },
    ],
  },
  {
    id: 'microsoft-365',
    name: 'MICROSOFT 365',
    category: 'editing',
    emoji: '💻',
    accent: 'blue',
    plans: [
      {
        type: 'Famplan',
        items: [{ duration: '1 Bulan', price: 15000 }],
      },
    ],
  },
  {
    id: 'i-love-pdf',
    name: 'I LOVE PDF',
    category: 'editing',
    emoji: '📄',
    accent: 'pink',
    plans: [
      {
        type: 'Sharing',
        items: [{ duration: '1 Bulan', price: 20000 }],
      },
    ],
  },
  {
    id: 'canva',
    name: 'CANVA',
    category: 'editing',
    emoji: '🎨',
    accent: 'yellow',
    addon: {
      id: 'designer',
      label: 'Tambah Designer',
      price: 2000,
      applyToPlan: 'Member',
    },
    plans: [
      {
        type: 'Member',
        note: 'Centang add-on di atas kalau mau sekalian Designer (+Rp 2.000) ✨',
        items: [
          { duration: '1 Hari', price: 3000 },
          { duration: '2 Hari', price: 5000 },
          { duration: '5 Hari', price: 7000 },
          { duration: '7 Hari', price: 12000 },
          { duration: '1 Bulan', price: 12000 },
          { duration: '2 Bulan', price: 14000 },
          { duration: '3 Bulan', price: 17000 },
          { duration: '4 Bulan', price: 20000 },
          { duration: '5 Bulan', price: 24000 },
          { duration: '6 Bulan', price: 27000 },
          { duration: '1 Tahun', price: 37000 },
        ],
      },
    ],
  },
  {
    id: 'meitu',
    name: 'MEITU',
    category: 'editing',
    emoji: '🎀',
    accent: 'pink',
    plans: [
      {
        type: 'Sharing',
        items: [{ duration: '7 Hari', price: 20000 }],
      },
      {
        type: 'Private',
        items: [{ duration: '7 Hari', price: 30000 }],
      },
    ],
  },

  // ===================== MUSIC APPS =====================
  {
    id: 'spotify',
    name: 'SPOTIFY',
    category: 'music',
    emoji: '🎧',
    accent: 'green',
    plans: [
      {
        type: 'Indplan Harian',
        items: [
          { duration: '1 Hari', price: 6000 },
          { duration: '3 Hari', price: 13000 },
          { duration: '5 Hari', price: 15000 },
          { duration: '7 Hari', price: 18000 },
          { duration: '14 Hari', price: 25000 },
        ],
      },
    ],
  },
  {
    id: 'apple-music',
    name: 'APPLE MUSIC',
    category: 'music',
    emoji: '🎵',
    accent: 'pink',
    plans: [
      {
        type: 'Invite Family',
        items: [
          { duration: '1 Bulan', price: 17000 },
          { duration: '2 Bulan', price: 23000 },
          { duration: '3 Bulan', price: 32000 },
        ],
      },
    ],
  },

  // ===================== AI NEEDS ETC =====================
  {
    id: 'chatgpt',
    name: 'CHATGPT',
    category: 'ai',
    emoji: '🤖',
    accent: 'green',
    plans: [
      {
        type: 'Go Sharing',
        items: [
          { duration: '1 Hari', price: 9000 },
          { duration: '2 Hari', price: 14000 },
          { duration: '3 Hari', price: 18000 },
          { duration: '7 Hari', price: 23000 },
          { duration: '1 Bulan', price: 40000 },
        ],
      },
      {
        type: 'Plus 8',
        items: [
          { duration: '1 Hari', price: 12000 },
          { duration: '3 Hari', price: 16000 },
          { duration: '7 Hari', price: 23000 },
          { duration: '1 Bulan', price: 59000 },
        ],
      },
      {
        type: 'Plus 5',
        items: [
          { duration: '1 Hari', price: 17000 },
          { duration: '3 Hari', price: 25000 },
          { duration: '7 Hari', price: 33000 },
          { duration: '1 Bulan', price: 80000 },
        ],
      },
    ],
  },
  {
    id: 'gemini',
    name: 'GEMINI',
    category: 'ai',
    emoji: '💎',
    accent: 'blue',
    plans: [
      {
        type: 'Famplan (Invite Email)',
        items: [
          { duration: '1 Bulan', price: 25000 },
          { duration: '2 Bulan', price: 40000 },
          { duration: '3 Bulan', price: 55000 },
        ],
      },
    ],
  },
];
