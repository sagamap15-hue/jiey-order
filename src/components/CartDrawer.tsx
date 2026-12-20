import { useEffect, useState, type RefObject } from 'react';
import {
  Check,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import {
  buildWhatsAppOrderUrl,
  formatAppDisplayName,
  formatRupiah,
  type CartItem,
} from '../utils/format';
import { SparkleSvg } from './Decorations';

interface CartDrawerProps {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  items: CartItem[];
  twitterHandle: string;
  onTwitterHandleChange: (val: string) => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
  cartButtonRef: RefObject<HTMLButtonElement | null>;
  isCartBouncing: boolean;
}

export function CartDrawer({
  isOpen,
  onOpen,
  onClose,
  items,
  twitterHandle,
  onTwitterHandleChange,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  cartButtonRef,
  isCartBouncing,
}: CartDrawerProps) {
  const [confirmClear, setConfirmClear] = useState(false);
  const [copied, setCopied] = useState(false);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const whatsappOrderUrl = buildWhatsAppOrderUrl(items, twitterHandle);

  useEffect(() => {
    if (!isOpen) {
      setConfirmClear(false);
      return;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleCopySummary = async () => {
    const lines = ['Halo kak, aku mau order 🧸'];
    items.forEach((item, index) => {
      const addonSuffix = item.addonLabel ? ` + ${item.addonLabel}` : '';
      lines.push(
        `${index + 1}. ${formatAppDisplayName(item.appName)} – ${item.planType}${addonSuffix} – ${item.duration} x${item.quantity} = ${formatRupiah(item.unitPrice * item.quantity)}`
      );
    });
    lines.push(`Total: ${formatRupiah(totalPrice)}`);
    lines.push(`Nama Twitter/X aku: ${twitterHandle.trim() || '-'}`);

    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failure silently in restricted contexts
    }
  };

  return (
    <>
      {/* Floating Cart Button */}
      <div className="fixed bottom-5 right-4 sm:right-6 z-40">
        {totalItems > 0 && (
          <span
            className="absolute inset-0 rounded-full bg-[#ef3d8b]/35 animate-halo pointer-events-none"
            aria-hidden="true"
          />
        )}
        <button
          ref={cartButtonRef}
          type="button"
          onClick={onOpen}
          aria-label={`Buka keranjang belanja, ${totalItems} item`}
          className={`relative sticker-btn flex items-center gap-2.5 rounded-full bg-[#ef3d8b] hover:bg-[#dc2b79] text-white px-4 sm:px-5 py-3.5 min-h-[54px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3a2540] focus-visible:ring-offset-2 ${
            isCartBouncing ? 'animate-cart-pop' : ''
          }`}
        >
          <span className="relative">
            <ShoppingBag className="w-6 h-6" />
            <span className="absolute -top-2.5 -right-2.5 min-w-[22px] h-[22px] px-1 rounded-full bg-[#ffe26f] text-[#3a2540] text-xs font-bold tabular-nums border-2 border-[#3a2540] flex items-center justify-center">
              {totalItems}
            </span>
          </span>
          <span className="text-sm font-bold whitespace-nowrap tabular-nums">
            {totalItems > 0 ? formatRupiah(totalPrice) : 'Keranjang'}
          </span>
        </button>
      </div>

      {/* Overlay Drawer (Desktop: Right Drawer, Mobile: Bottom Sheet) */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-stretch sm:justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Keranjang Belanja Kedai Jieyaeong"
        >
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-[#3a2540]/45 backdrop-blur-xs animate-fade-in"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Sheet / Drawer Panel */}
          <div className="relative z-10 w-full sm:max-w-md max-h-[90vh] sm:max-h-screen sm:h-full bg-[#fff9fc] border-t-[3px] sm:border-t-0 sm:border-l-[3px] border-[#3a2540] rounded-t-[2rem] sm:rounded-t-none sm:rounded-l-[2rem] flex flex-col overflow-hidden shadow-2xl animate-drawer-up sm:animate-drawer-right">
            {/* Mobile drag handle */}
            <div className="sm:hidden flex justify-center pt-2.5 pb-1 bg-gradient-to-r from-[#ffd6e8] via-[#fff4ba] to-[#d6f2ff]">
              <span className="w-12 h-1.5 rounded-full bg-[#3a2540]/30" aria-hidden="true" />
            </div>

            {/* Header */}
            <div className="flex items-center justify-between gap-3 px-5 py-4 bg-gradient-to-r from-[#ffd6e8] via-[#fff4ba] to-[#d6f2ff] border-b-[2.5px] border-[#3a2540]">
              <div className="flex items-center gap-2.5 min-w-0">
                <SparkleSvg className="w-6 h-6 shrink-0" color="#FFE26F" />
                <div className="min-w-0">
                  <h2 className="font-display text-xl text-[#3a2540] leading-tight">
                    Keranjang Kamu
                  </h2>
                  <p className="font-hand text-base font-bold text-[#63486b] leading-none">
                    {totalItems} item siap checkout 🧸
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup keranjang"
                className="sticker-btn-sm w-10 h-10 rounded-full bg-white hover:bg-[#fff0f6] flex items-center justify-center text-[#3a2540] cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
              {items.length === 0 ? (
                <div className="py-12 text-center space-y-3">
                  <div className="text-5xl animate-wiggle inline-block" aria-hidden="true">
                    🧸
                  </div>
                  <p className="font-display text-xl text-[#3a2540]">
                    Keranjang masih kosong nih
                  </p>
                  <p className="text-sm font-semibold text-[#63486b] max-w-xs mx-auto">
                    Yuk pilih aplikasi favorit kak dulu, klik tombol &ldquo;+ Keranjang&rdquo; biar langsung masuk ke sini ✨
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="sticker-btn-sm mt-2 inline-flex items-center gap-2 rounded-full bg-[#ffe26f] px-5 py-2.5 text-sm font-bold text-[#3a2540] cursor-pointer"
                  >
                    <span>Pilih Aplikasi</span>
                  </button>
                </div>
              ) : (
                <>
                  {items.map((item) => {
                    const lineTotal = item.unitPrice * item.quantity;
                    return (
                      <div
                        key={item.key}
                        className="bg-white rounded-2xl border-2 border-[#3a2540] p-3.5 shadow-[0_3px_0_rgba(58,37,64,0.12)] flex flex-col gap-2.5"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="font-bold text-sm sm:text-[15px] text-[#3a2540] leading-tight">
                              {formatAppDisplayName(item.appName)}
                            </p>
                            <p className="text-xs font-semibold text-[#63486b] mt-0.5 leading-snug">
                              {item.planType}
                              {item.addonLabel ? ` + ${item.addonLabel}` : ''} · {item.duration}
                            </p>
                            <p className="text-xs font-bold text-[#831843] mt-0.5 tabular-nums">
                              {formatRupiah(item.unitPrice)} / item
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.key)}
                            aria-label={`Hapus ${formatAppDisplayName(item.appName)} ${item.planType}`}
                            className="w-8 h-8 rounded-full bg-[#fff0f6] hover:bg-[#ffd6e8] border border-[#3a2540]/30 flex items-center justify-center text-[#9d174d] cursor-pointer shrink-0 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="flex items-center justify-between gap-3 pt-2 border-t border-dashed border-[#3a2540]/15">
                          {/* Stepper */}
                          <div className="inline-flex items-center gap-1.5 bg-[#fff5fa] rounded-full border-2 border-[#3a2540] p-0.5">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.key, -1)}
                              aria-label="Kurangi jumlah"
                              className="w-7 h-7 rounded-full bg-white hover:bg-[#ffd6e8] flex items-center justify-center text-[#3a2540] cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="min-w-[26px] text-center text-sm font-bold text-[#3a2540] tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.key, 1)}
                              aria-label="Tambah jumlah"
                              className="w-7 h-7 rounded-full bg-[#ffe26f] hover:bg-[#ffd63f] flex items-center justify-center text-[#3a2540] cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <span className="text-[15px] font-bold text-[#3a2540] tabular-nums">
                            {formatRupiah(lineTotal)}
                          </span>
                        </div>
                      </div>
                    );
                  })}

                  {/* Clear cart inline confirmation */}
                  <div className="flex justify-end pt-1">
                    {!confirmClear ? (
                      <button
                        type="button"
                        onClick={() => setConfirmClear(true)}
                        className="text-xs font-bold text-[#9d174d] hover:underline inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Kosongkan keranjang</span>
                      </button>
                    ) : (
                      <div className="flex items-center gap-2 bg-[#ffe4ef] border-2 border-[#3a2540] rounded-full px-3 py-1">
                        <span className="text-xs font-bold text-[#3a2540]">Yakin kosongkan?</span>
                        <button
                          type="button"
                          onClick={() => {
                            onClearCart();
                            setConfirmClear(false);
                          }}
                          className="text-xs font-bold bg-[#ef3d8b] text-white px-2.5 py-0.5 rounded-full cursor-pointer"
                        >
                          Ya
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmClear(false)}
                          className="text-xs font-bold bg-white text-[#3a2540] px-2.5 py-0.5 rounded-full border border-[#3a2540] cursor-pointer"
                        >
                          Batal
                        </button>
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>

            {/* Footer / Checkout */}
            {items.length > 0 && (
              <div className="border-t-[2.5px] border-[#3a2540] bg-white px-5 py-4 space-y-3">
                {/* Optional Twitter/X handle input */}
                <div>
                  <label
                    htmlFor="twitter-handle-input"
                    className="block font-hand text-base font-bold text-[#3a2540] mb-1"
                  >
                    Nama Twitter/X kamu (opsional) 💗
                  </label>
                  <input
                    id="twitter-handle-input"
                    type="text"
                    value={twitterHandle}
                    onChange={(e) => onTwitterHandleChange(e.target.value)}
                    placeholder="contoh: @usernamekamu"
                    className="w-full rounded-full bg-[#f0f9ff] border-2 border-[#3a2540] px-4 py-2 text-sm font-bold text-[#3a2540] placeholder:text-[#6c869c] focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#61d0ff]"
                  />
                </div>

                {/* Total */}
                <div className="flex items-center justify-between pt-1">
                  <span className="text-sm font-bold text-[#63486b]">Total Harga</span>
                  <span className="font-display text-2xl text-[#ef3d8b] tabular-nums">
                    {formatRupiah(totalPrice)}
                  </span>
                </div>

                {/* Buttons */}
                <div className="flex flex-col gap-2">
                  <a
                    href={whatsappOrderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sticker-btn w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#b5ed79] hover:bg-[#a2e160] text-[#21400e] font-bold text-base py-3.5 px-5 min-h-[50px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#65a30d]"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>Checkout via WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center justify-center gap-1.5 text-xs font-bold text-[#63486b] hover:text-[#3a2540] py-1 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#2d6a11]" />
                        <span className="text-[#2d6a11]">Format order tersalin!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Salin format order</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
