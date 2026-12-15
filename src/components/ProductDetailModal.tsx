import { useEffect, useRef, useState } from 'react';
import { Flower2, ShoppingBag, X } from 'lucide-react';
import type { Perfume } from '../data/perfumes';
import { BottleArt } from './BottleArt';

interface ProductDetailModalProps {
  perfume: Perfume | null;
  onClose: () => void;
  onAddToBag: (perfume: Perfume, sizeType: 'full' | 'travel') => void;
}

export function ProductDetailModal({
  perfume,
  onClose,
  onAddToBag,
}: ProductDetailModalProps) {
  const [selectedSize, setSelectedSize] = useState<'full' | 'travel'>('full');
  const [imgError, setImgError] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!perfume) return;
    setSelectedSize('full');
    setImgError(false);
    const timer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 10);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [perfume, onClose]);

  if (!perfume) return null;

  const activeVolume = selectedSize === 'full' ? perfume.volumeMl : perfume.travelVolumeMl;
  const activePrice = selectedSize === 'full' ? perfume.price : perfume.travelPrice;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div
        className="fixed inset-0 bg-inverse-surface/45 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="detail-modal-title"
        className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-surface-container-lowest border border-outline-variant shadow-2xl grid grid-cols-1 lg:grid-cols-12"
      >
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label={`Close details for ${perfume.name}`}
          className="absolute top-4 right-4 z-20 inline-flex items-center justify-center w-[44px] h-[44px] rounded-full bg-surface-container-lowest/95 text-on-surface border border-outline-variant hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 cursor-pointer"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        {/* Left: Product Image & Fragrance Profile */}
        <div className="lg:col-span-5 bg-surface-container-low p-6 flex flex-col gap-5 border-b lg:border-b-0 lg:border-r border-outline-variant">
          <div className="aspect-[4/3] rounded-xl overflow-hidden bg-surface-container border border-outline-variant">
            {perfume.image && !imgError ? (
              <img
                src={perfume.image}
                alt={perfume.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : perfume.flaconStyle ? (
              <BottleArt
                style={perfume.flaconStyle}
                brand={perfume.brand}
                name={perfume.name}
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center gap-2 p-6 text-center">
                <Flower2 className="w-8 h-8 text-secondary/70" aria-hidden="true" />
                <span className="font-headline text-xl text-on-surface">{perfume.name}</span>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-3 text-sm">
            <div className="flex items-center justify-between py-2 border-b border-outline-variant">
              <span className="text-on-surface-variant">Perfume House</span>
              <span className="font-semibold text-xs text-on-surface text-right">
                {perfume.brand} · {perfume.brandOrigin}
              </span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-outline-variant">
              <span className="text-on-surface-variant">Concentration</span>
              <span className="font-mono text-xs font-medium text-on-surface">
                {perfume.concentration}
              </span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-outline-variant">
              <span className="text-on-surface-variant">Longevity</span>
              <span className="font-mono text-xs font-medium text-on-surface tabular-nums">
                {perfume.longevity}
              </span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-outline-variant">
              <span className="text-on-surface-variant">Sillage</span>
              <span className="font-mono text-xs font-medium text-on-surface">
                {perfume.sillage}
              </span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-on-surface-variant">Collection</span>
              <span className="font-mono text-xs font-medium text-secondary">
                {perfume.edition}
              </span>
            </div>
          </div>

          <p className="text-xs leading-[18px] text-on-surface-variant pt-1">
            {perfume.packagingNote}
          </p>
        </div>

        {/* Right: Story, Bottle Size Selector & Scent Pyramid */}
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col gap-6">
          <div className="pr-12 flex flex-col gap-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-[0.35px] text-secondary">
              <span className="uppercase">{perfume.brand}</span>
              <span aria-hidden="true">·</span>
              <span className="text-on-surface-variant">{perfume.family}</span>
              <span aria-hidden="true">·</span>
              <span className="text-on-surface-variant">{perfume.concentration}</span>
            </div>
            <h2
              id="detail-modal-title"
              className="font-headline text-[34px] leading-[40px] font-semibold text-on-surface"
            >
              {perfume.name}
            </h2>
            <p className="text-sm leading-[22px] text-on-surface-variant pt-1">
              {perfume.story}
            </p>
          </div>

          {/* Volume Selector & Primary Action */}
          <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2" role="group" aria-label="Select bottle volume">
                <button
                  type="button"
                  aria-pressed={selectedSize === 'full'}
                  onClick={() => setSelectedSize('full')}
                  className={`min-h-[40px] px-4 py-1.5 rounded-full font-bold text-xs tracking-[0.25px] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    selectedSize === 'full'
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container-lowest text-on-surface border border-outline-variant hover:bg-surface-container'
                  }`}
                >
                  {perfume.volumeMl} ml Full Bottle
                </button>
                <button
                  type="button"
                  aria-pressed={selectedSize === 'travel'}
                  onClick={() => setSelectedSize('travel')}
                  className={`min-h-[40px] px-4 py-1.5 rounded-full font-bold text-xs tracking-[0.25px] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    selectedSize === 'travel'
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container-lowest text-on-surface border border-outline-variant hover:bg-surface-container'
                  }`}
                >
                  {perfume.travelVolumeMl} ml Travel Spray
                </button>
              </div>

              <span className="font-mono text-lg font-medium text-on-surface tabular-nums">
                ${activePrice.toFixed(2)}
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                onAddToBag(perfume, selectedSize);
                onClose();
              }}
              className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-primary text-on-primary font-bold text-sm tracking-[0.25px] hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-colors duration-150 cursor-pointer"
            >
              <ShoppingBag className="w-[18px] h-[18px]" aria-hidden="true" />
              <span>
                Add {activeVolume} ml to bag · ${activePrice.toFixed(2)}
              </span>
            </button>
          </div>

          {/* Scent Notes Pyramid */}
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-bold text-on-surface tracking-[0.2px]">
              Fragrance Notes
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {(
                [
                  { label: 'Top Notes', items: perfume.notes.top },
                  { label: 'Heart Notes', items: perfume.notes.heart },
                  { label: 'Base Notes', items: perfume.notes.base },
                ] as const
              ).map((tier) => (
                <div
                  key={tier.label}
                  className="p-3.5 rounded-xl bg-surface-container-lowest border border-outline-variant flex flex-col gap-2.5"
                >
                  <span className="font-mono text-[11px] font-medium uppercase tracking-[0.4px] text-secondary">
                    {tier.label}
                  </span>
                  <ul className="flex flex-col gap-2">
                    {tier.items.map((note) => (
                      <li key={note.name} className="flex flex-col">
                        <span className="text-xs font-bold text-on-surface">{note.name}</span>
                        <span className="text-[11px] text-on-surface-variant">{note.detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-on-surface-variant">
            <span>
              Guaranteed authentic {perfume.brand} release · Includes complimentary 2 ml sample with full bottles
            </span>
            <span className="font-mono text-secondary shrink-0">Sealed &amp; boxed</span>
          </div>
        </div>
      </div>
    </div>
  );
}
