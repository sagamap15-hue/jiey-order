import { useEffect, useMemo, useState } from 'react';
import { ExternalLink, MessageCircle, Send, Star, Trash2 } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig.js';
import { PRICELIST } from '../data/pricelist.js';
import { formatAppDisplayName } from '../utils/format';
import { HeartSvg, SparkleSvg } from './Decorations';

interface ReviewItem {
  id: string;
  name: string;
  app: string;
  rating: number;
  comment: string;
  createdAt: string;
}

const REVIEWS_STORAGE_KEY = 'kedai_jieyaeong_reviews_v1';

const RATING_LABELS: Record<number, string> = {
  1: 'Kurang puas 🥺',
  2: 'Cukup oke',
  3: 'Lumayan bagus!',
  4: 'Suka banget ✨',
  5: 'Recommended poll! 🧸⭐',
};

function loadSavedReviews(): ReviewItem[] {
  try {
    const raw = localStorage.getItem(REVIEWS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function TestimonialsSection() {
  const [reviews, setReviews] = useState<ReviewItem[]>(loadSavedReviews);
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [name, setName] = useState<string>('');
  const [selectedApp, setSelectedApp] = useState<string>('Netflix');
  const [comment, setComment] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [justSubmitted, setJustSubmitted] = useState<ReviewItem | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(reviews));
    } catch {
      // Ignore storage errors
    }
  }, [reviews]);

  const avgRating = useMemo(() => {
    if (reviews.length === 0) return 0;
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    return sum / reviews.length;
  }, [reviews]);

  const starCounts = useMemo(() => {
    const map: Record<number, number> = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    reviews.forEach((r) => {
      map[r.rating] = (map[r.rating] || 0) + 1;
    });
    return map;
  }, [reviews]);

  const activeStars = hoverRating || rating;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedComment = comment.trim();
    if (!trimmedComment) {
      setErrorMsg('Tulis ulasan singkat dulu ya kak ✨');
      return;
    }

    const newReview: ReviewItem = {
      id: `${Date.now()}`,
      name: name.trim() || 'Pembeli Gemas',
      app: selectedApp,
      rating,
      comment: trimmedComment,
      createdAt: new Date().toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    setReviews((prev) => [newReview, ...prev]);
    setJustSubmitted(newReview);
    setComment('');
    setName('');
    setRating(5);
    setErrorMsg('');
  };

  const handleDeleteReview = (id: string) => {
    setReviews((prev) => prev.filter((r) => r.id !== id));
    if (justSubmitted?.id === id) setJustSubmitted(null);
  };

  const waReviewUrl = justSubmitted
    ? `${SITE_CONFIG.whatsappUrl}?text=${encodeURIComponent(
        `Halo kak admin Kedai Jieyaeong! Ini ulasan aku:\n${'⭐'.repeat(justSubmitted.rating)} (${justSubmitted.rating}/5)\nAplikasi: ${justSubmitted.app}\nNama: ${justSubmitted.name}\n"${justSubmitted.comment}"`
      )}`
    : SITE_CONFIG.whatsappUrl;

  return (
    <section id="testimoni" className="max-w-6xl mx-auto px-4 sm:px-6 pt-14 sm:pt-16">
      {/* Header */}
      <div className="text-center mb-7">
        <div className="inline-flex items-center gap-2 font-hand text-xl sm:text-2xl font-bold text-[#0c4a6e]">
          <SparkleSvg className="w-5 h-5 animate-twinkle" color="#FFE26F" />
          <span>Bukti transaksi &amp; ulasan pembeli</span>
          <SparkleSvg className="w-5 h-5 animate-twinkle [animation-delay:0.8s]" color="#EF3D8B" />
        </div>
        <h2 className="font-display text-3xl sm:text-4xl title-glitter-sm mt-1">
          Testimoni &amp; Ulasan Bintang
        </h2>
      </div>

      {/* Telegram Testi Banner */}
      <div className="relative grad-blue sticker-card px-5 sm:px-8 py-6 mb-7 flex flex-col md:flex-row items-center justify-between gap-5 overflow-hidden">
        <HeartSvg
          className="hidden sm:block absolute -top-3 -left-3 w-10 h-10 opacity-40 pointer-events-none"
          color="#FFFFFF"
        />

        <div className="flex items-center gap-4 text-center md:text-left flex-col sm:flex-row">
          <div className="w-14 h-14 rounded-2xl bg-white border-[2.5px] border-[#3a2540] shadow-[0_4px_0_rgba(58,37,64,0.18)] flex items-center justify-center shrink-0">
            <Send className="w-7 h-7 text-[#0088cc] -rotate-6" />
          </div>
          <div>
            <h3 className="font-display text-xl sm:text-2xl text-[#173042] leading-tight">
              Channel Testimoni Telegram
            </h3>
            <p className="text-sm sm:text-base font-bold text-[#173042]/80 mt-0.5">
              Cek bukti order &amp; review asli pelanggan Kedai Jieyaeong di{' '}
              <span className="underline">{SITE_CONFIG.telegramHandle}</span> 💗
            </p>
          </div>
        </div>

        <a
          href={SITE_CONFIG.telegramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="sticker-btn inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-[#fffef3] text-[#173042] font-bold text-sm sm:text-base px-6 py-3 min-h-[48px] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3a2540]"
        >
          <Send className="w-4 h-4 text-[#0088cc]" />
          <span>Buka Telegram Testi</span>
          <ExternalLink className="w-4 h-4 opacity-70" />
        </a>
      </div>

      {/* Review Form + Summary & List */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Form Kasih Ulasan Bintang */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-5 bg-white/95 sticker-card p-5 sm:p-6 space-y-4"
        >
          <div>
            <h3 className="font-display text-xl text-[#3a2540] leading-tight">
              Kasih Ulasan Bintang ⭐️
            </h3>
            <p className="font-hand text-base font-bold text-[#63486b]">
              Sudah pernah order? Share pengalamanmu di sini yuk kak!
            </p>
          </div>

          {/* Interactive Star Picker */}
          <div className="bg-[#fffcef] rounded-2xl border-2 border-[#3a2540] p-3.5 text-center">
            <div
              className="flex items-center justify-center gap-1.5"
              role="radiogroup"
              aria-label="Pilih rating bintang"
            >
              {[1, 2, 3, 4, 5].map((starValue) => {
                const isFilled = starValue <= activeStars;
                return (
                  <button
                    key={starValue}
                    type="button"
                    role="radio"
                    aria-checked={rating === starValue}
                    aria-label={`${starValue} bintang`}
                    onClick={() => setRating(starValue)}
                    onMouseEnter={() => setHoverRating(starValue)}
                    onMouseLeave={() => setHoverRating(0)}
                    className="p-1 transition-transform duration-150 hover:scale-125 active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ef3d8b] rounded-full"
                  >
                    <Star
                      className={`w-8 h-8 sm:w-9 sm:h-9 transition-colors ${
                        isFilled
                          ? 'fill-[#ffd026] text-[#3a2540] stroke-[2]'
                          : 'fill-white text-[#3a2540]/40 stroke-[2]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
            <p className="font-hand text-base font-bold text-[#5e3d02] mt-1.5">
              {RATING_LABELS[activeStars]}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="review-name"
                className="block text-xs font-bold text-[#3a2540] mb-1"
              >
                Nama / Twitter/X (opsional)
              </label>
              <input
                id="review-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="misal: @namakamu"
                className="w-full rounded-full bg-[#fff7fb] border-2 border-[#3a2540] px-3.5 py-2 text-sm font-bold text-[#3a2540] placeholder:text-[#8f7499] focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#ef3d8b]/50"
              />
            </div>

            <div>
              <label
                htmlFor="review-app"
                className="block text-xs font-bold text-[#3a2540] mb-1"
              >
                Aplikasi yang dibeli
              </label>
              <select
                id="review-app"
                value={selectedApp}
                onChange={(e) => setSelectedApp(e.target.value)}
                className="w-full rounded-full bg-[#fff7fb] border-2 border-[#3a2540] px-3.5 py-2 text-sm font-bold text-[#3a2540] focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#ef3d8b]/50"
              >
                {PRICELIST.map((app) => {
                  const display = formatAppDisplayName(app.name);
                  return (
                    <option key={app.id} value={display}>
                      {display}
                    </option>
                  );
                })}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="review-comment"
              className="block text-xs font-bold text-[#3a2540] mb-1"
            >
              Ulasan kamu
            </label>
            <textarea
              id="review-comment"
              rows={3}
              value={comment}
              onChange={(e) => {
                setComment(e.target.value);
                if (errorMsg) setErrorMsg('');
              }}
              placeholder="Admin ramah banget, proses cepat, akun lancar jaya! ✨"
              className="w-full rounded-2xl bg-[#fff7fb] border-2 border-[#3a2540] px-3.5 py-2.5 text-sm font-semibold text-[#3a2540] placeholder:text-[#8f7499] focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#ef3d8b]/50 resize-none"
            />
            {errorMsg && (
              <p className="text-xs font-bold text-[#9d174d] mt-1">{errorMsg}</p>
            )}
          </div>

          <button
            type="submit"
            className="sticker-btn w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#ffe26f] hover:bg-[#ffd63f] text-[#3a2540] font-bold text-sm sm:text-base py-3 px-5 min-h-[46px] cursor-pointer"
          >
            <Star className="w-4 h-4 fill-[#ef3d8b] text-[#3a2540]" />
            <span>Kirim Ulasan Bintang</span>
          </button>

          {justSubmitted && (
            <div className="rounded-2xl bg-[#e8f7d0] border-2 border-[#3a2540] p-3 text-center space-y-2 animate-card-enter">
              <p className="text-xs sm:text-sm font-bold text-[#21400e]">
                Makasih banyak ulasannya kak {justSubmitted.name}! Ulasanmu sudah tampil ✨
              </p>
              <a
                href={waReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#21400e] underline"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Kirim juga ke WhatsApp admin</span>
              </a>
            </div>
          )}
        </form>

        {/* Rating Summary & Landscape Scroll Reviews */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          {/* Rating Summary Card */}
          <div className="bg-white/95 sticker-card p-5 flex flex-col sm:flex-row items-center gap-5">
            <div className="text-center sm:pr-5 sm:border-r-2 sm:border-dashed sm:border-[#3a2540]/20 shrink-0">
              <div className="font-display text-4xl text-[#ef3d8b] tabular-nums leading-none">
                {reviews.length > 0 ? avgRating.toFixed(1) : '—'}
              </div>
              <div className="flex items-center justify-center gap-0.5 mt-1.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    className={`w-4 h-4 ${
                      reviews.length > 0 && s <= Math.round(avgRating)
                        ? 'fill-[#ffd026] text-[#3a2540]'
                        : 'fill-[#f4eef6] text-[#3a2540]/30'
                    }`}
                  />
                ))}
              </div>
              <p className="font-hand text-base font-bold text-[#63486b] mt-1">
                {reviews.length} ulasan tersimpan
              </p>
            </div>

            <div className="flex-1 w-full space-y-1.5">
              {[5, 4, 3, 2, 1].map((starNum) => {
                const count = starCounts[starNum] || 0;
                const pct = reviews.length > 0 ? (count / reviews.length) * 100 : 0;
                return (
                  <div key={starNum} className="flex items-center gap-2 text-xs font-bold">
                    <span className="w-7 inline-flex items-center gap-0.5 text-[#3a2540] tabular-nums">
                      {starNum}
                      <Star className="w-3 h-3 fill-[#ffd026] text-[#3a2540]" />
                    </span>
                    <div className="flex-1 h-2.5 rounded-full bg-[#fff0f6] border border-[#3a2540]/30 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#ffe26f] to-[#ef3d8b] transition-all duration-300"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="w-5 text-right text-[#63486b] tabular-nums">{count}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Horizontal Scroll Reviews Shelf */}
          {reviews.length === 0 ? (
            <div className="bg-white/92 sticker-card p-7 text-center space-y-2.5">
              <div className="text-4xl inline-block animate-wiggle" aria-hidden="true">
                💌
              </div>
              <h4 className="font-display text-xl text-[#3a2540]">
                Belum ada ulasan di web ini
              </h4>
              <p className="text-sm font-semibold text-[#63486b] max-w-md mx-auto">
                Jadilah yang pertama kasih bintang di samping, atau intip semua bukti testimoni asli kami di channel Telegram{' '}
                <a
                  href={SITE_CONFIG.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#ef3d8b] underline font-bold"
                >
                  {SITE_CONFIG.telegramHandle}
                </a>{' '}
                ✨
              </p>
            </div>
          ) : (
            <div className="landscape-scroll flex flex-row gap-3.5 overflow-x-auto snap-x snap-mandatory pb-4">
              {reviews.map((review) => (
                <article
                  key={review.id}
                  className="w-[82vw] sm:w-[300px] shrink-0 snap-start bg-white/95 sticker-card p-4 flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-0.5">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            className={`w-4 h-4 ${
                              s <= review.rating
                                ? 'fill-[#ffd026] text-[#3a2540]'
                                : 'fill-white text-[#3a2540]/25'
                            }`}
                          />
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteReview(review.id)}
                        aria-label="Hapus ulasan"
                        className="text-[#8a6d94] hover:text-[#ef3d8b] cursor-pointer p-0.5"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <p className="text-sm font-semibold text-[#3a2540] mt-2.5 leading-relaxed">
                      &ldquo;{review.comment}&rdquo;
                    </p>
                  </div>

                  <div className="pt-2 border-t border-dashed border-[#3a2540]/15 flex items-center justify-between gap-2 text-xs font-bold">
                    <div className="min-w-0">
                      <p className="text-[#3a2540] truncate">{review.name}</p>
                      <p className="font-hand text-sm text-[#831843] leading-none">
                        Order: {review.app}
                      </p>
                    </div>
                    <span className="text-[#8a6d94] shrink-0">{review.createdAt}</span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
