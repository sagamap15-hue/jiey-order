import { useState } from 'react';
import { Check, Palette } from 'lucide-react';
import {
  ACCENT_STYLES,
  formatRupiah,
  type CartItem,
  type PricelistApp,
} from '../utils/format';
import { AppLogo } from './AppLogo';
import { PriceRow } from './PriceRow';

interface AppCardProps {
  app: PricelistApp;
  animationIndex: number;
  layout?: 'landscape' | 'grid';
  onAddToCart: (item: Omit<CartItem, 'quantity'>, sourceEl: HTMLElement) => void;
}

export function AppCard({
  app,
  animationIndex,
  layout = 'landscape',
  onAddToCart,
}: AppCardProps) {
  const styles = ACCENT_STYLES[app.accent];
  const [addonEnabled, setAddonEnabled] = useState(false);

  const hasAddon = Boolean(app.addon);
  const addonPrice = hasAddon && addonEnabled && app.addon ? app.addon.price : 0;
  const addonLabel =
    hasAddon && addonEnabled && app.addon
      ? app.addon.label.replace(/^Tambah\s+/i, '')
      : undefined;

  const isLandscape = layout === 'landscape';
  const useTwoColPlans = isLandscape && app.plans.length >= 2;
  const isSinglePlanLong = isLandscape && app.plans.length === 1 && app.plans[0].items.length >= 6;

  // Dynamic width in landscape shelf so multi-plan cards feel nicely horizontal
  const widthClass = isLandscape
    ? useTwoColPlans || isSinglePlanLong
      ? 'w-[88vw] sm:w-[560px] lg:w-[640px] shrink-0 snap-start'
      : 'w-[84vw] sm:w-[360px] lg:w-[390px] shrink-0 snap-start'
    : 'w-full';

  return (
    <article
      className={`animate-card-enter bg-white/95 sticker-card overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-1 ${widthClass}`}
      style={{ animationDelay: `${Math.min(animationIndex * 45, 360)}ms` }}
    >
      {/* Glossy pastel card header with realistic SVG app icon */}
      <div
        className={`relative bg-gradient-to-br ${styles.headerGrad} px-4 sm:px-5 py-3.5 border-b-[2.5px] border-[#3a2540]`}
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <AppLogo
              appId={app.id}
              name={app.name}
              fallbackEmoji={app.emoji}
              sizeClass="w-12 h-12"
            />
            <div className="min-w-0">
              <h3 className="font-display text-lg sm:text-[21px] text-[#3a2540] tracking-wide leading-tight truncate">
                {app.name}
              </h3>
              <p className="font-hand text-base font-bold text-[#3a2540]/85 leading-tight">
                {app.plans.length} tipe paket tersedia
              </p>
            </div>
          </div>

          <span className="text-xl shrink-0" aria-hidden="true">
            {app.emoji}
          </span>
        </div>
      </div>

      {/* Card body: side-by-side plan columns in landscape mode */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col gap-3.5">
        {/* Optional Add-on Checkbox (khusus Canva Member: Tambah Designer +Rp 2.000) */}
        {app.addon && (
          <label
            className={`flex items-center justify-between gap-3 p-3 rounded-2xl border-2 border-[#3a2540] cursor-pointer transition-colors select-none ${
              addonEnabled ? 'bg-[#ffe26f]' : 'bg-[#fffcef] hover:bg-[#fff6c2]'
            }`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span
                className={`w-6 h-6 rounded-lg border-2 border-[#3a2540] flex items-center justify-center shrink-0 transition-colors ${
                  addonEnabled ? 'bg-[#ef3d8b] text-white' : 'bg-white'
                }`}
              >
                {addonEnabled && <Check className="w-4 h-4 stroke-[3]" />}
              </span>
              <input
                type="checkbox"
                checked={addonEnabled}
                onChange={(e) => setAddonEnabled(e.target.checked)}
                className="sr-only"
              />
              <div className="min-w-0">
                <span className="flex items-center gap-1.5 text-sm font-bold text-[#3a2540]">
                  <Palette className="w-4 h-4 text-[#ef3d8b] shrink-0" />
                  <span>{app.addon.label}</span>
                </span>
                <span className="block font-hand text-sm font-bold text-[#5e3d02]">
                  {addonEnabled
                    ? 'Aktif! Harga otomatis ditambah ✨'
                    : 'Opsional untuk Canva Member'}
                </span>
              </div>
            </div>

            <span className="text-sm font-bold text-[#3a2540] tabular-nums whitespace-nowrap shrink-0">
              +{formatRupiah(app.addon.price)}
            </span>
          </label>
        )}

        <div
          className={
            useTwoColPlans
              ? 'grid grid-cols-1 sm:grid-cols-2 gap-4 items-start'
              : 'flex flex-col gap-3.5'
          }
        >
          {app.plans.map((plan, planIdx) => {
            const applyAddonHere =
              Boolean(app.addon) &&
              (!app.addon?.applyToPlan || app.addon.applyToPlan === plan.type);

            const splitLongList = isSinglePlanLong && plan.items.length >= 6;

            return (
              <div
                key={plan.type}
                className={
                  !useTwoColPlans && planIdx > 0
                    ? 'pt-3 border-t-2 border-dashed border-[#3a2540]/15'
                    : ''
                }
              >
                <div className="flex items-baseline justify-between gap-2 mb-2">
                  <h4 className="font-bold text-sm sm:text-[15px] text-[#3a2540] flex items-center gap-1.5">
                    <span
                      className={`inline-block w-2.5 h-2.5 rounded-full border border-[#3a2540] shrink-0 ${
                        planIdx % 2 === 0 ? 'bg-[#ef3d8b]' : 'bg-[#61d0ff]'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{plan.type}</span>
                  </h4>
                </div>

                {plan.note && (
                  <p className="font-hand text-sm font-bold text-[#63486b] mb-2 leading-snug">
                    {plan.note}
                  </p>
                )}

                <div
                  className={
                    splitLongList
                      ? 'grid grid-cols-1 sm:grid-cols-2 gap-1.5'
                      : 'flex flex-col gap-1.5'
                  }
                >
                  {plan.items.map((priceItem) => {
                    const effectiveAddon = applyAddonHere ? addonPrice : 0;
                    const effectiveAddonLabel = applyAddonHere ? addonLabel : undefined;

                    return (
                      <PriceRow
                        key={`${plan.type}-${priceItem.duration}`}
                        appName={app.name}
                        planType={plan.type}
                        item={priceItem}
                        accent={app.accent}
                        extraPrice={effectiveAddon}
                        addonLabel={effectiveAddonLabel}
                        useHeartIcon={planIdx % 2 === 1}
                        onAddToCart={(e, effectivePrice) => {
                          const key = `${app.id}::${plan.type}::${priceItem.duration}::${
                            effectiveAddonLabel || 'std'
                          }`;
                          onAddToCart(
                            {
                              key,
                              appId: app.id,
                              appName: app.name,
                              planType: plan.type,
                              duration: priceItem.duration,
                              unitPrice: effectivePrice,
                              addonLabel: effectiveAddonLabel,
                            },
                            e.currentTarget
                          );
                        }}
                      />
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </article>
  );
}
