import { useState } from 'react';
import { Flower2, ShoppingBag } from 'lucide-react';
import type { Perfume } from '../data/perfumes';
import { BottleArt } from './BottleArt';

interface ProductCardProps {
  perfume: Perfume;
  featured?: boolean;
  onAddToBag: (perfume: Perfume) => void;
  onInspect: (perfume: Perfume) => void;
}

export function ProductCard({
  perfume,
  featured = false,
  onAddToBag,
  onInspect,
}: ProductCardProps) {
  const [imgError, setImgError] = useState(false);

  const specLine = `${perfume.concentration.toUpperCase()} · ${perfume.volumeMl} ML`;

  return (
    <article className="group flex flex-col h-full rounded-2xl bg-surface-container-lowest border border-outline-variant overflow-hidden shadow-[0_4px_20px_rgba(25,28,28,0.05)] hover:-translate-y-0.5 hover:shadow-[0_8px_28px_rgba(25,28,28,0.08)] transition-all duration-150">
      <div className="relative aspect-[4/3] bg-surface-container-low overflow-hidden">
        <button
          type="button"
          onClick={() => onInspect(perfume)}
          aria-label={`Inspect fragrance details for ${perfume.brand} ${perfume.name}`}
          className="block w-full h-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary cursor-pointer"
        >
          {perfume.image && !imgError ? (
            <img
              src={perfume.image}
              alt={perfume.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
            />
          ) : perfume.flaconStyle ? (
            <div className="w-full h-full group-hover:scale-[1.02] transition-transform duration-200">
              <BottleArt
                style={perfume.flaconStyle}
                brand={perfume.brand}
                name={perfume.name}
              />
            </div>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-surface-container-low to-surface-container p-6 text-center">
              <Flower2 className="w-8 h-8 text-secondary/70" aria-hidden="true" />
              <span className="font-headline text-xl text-on-surface">{perfume.name}</span>
              <span className="font-mono text-xs text-on-surface-variant">{specLine}</span>
            </div>
          )}
        </button>

        <span className="pointer-events-none absolute top-3 left-3 px-2.5 py-1 rounded-full bg-surface-container-lowest/95 text-on-surface font-bold text-xs tracking-[0.3px] border border-outline-variant">
          {perfume.family}
        </span>

        {perfume.badge && (
          <span className="pointer-events-none absolute top-3 right-3 px-2.5 py-1 rounded-full bg-tertiary text-on-tertiary font-bold text-xs tracking-[0.3px]">
            {perfume.badge}
          </span>
        )}
      </div>

      <div className={`flex flex-col flex-1 ${featured ? 'p-6' : 'p-4'} gap-2`}>
        <div className="flex flex-col gap-0.5">
          <span className="text-[11px] font-semibold uppercase tracking-[0.7px] text-secondary">
            {perfume.brand}
          </span>
          <header className="flex items-baseline justify-between gap-3">
            {featured ? (
              <h2 className="font-headline text-[26px] leading-[32px] font-semibold text-on-surface">
                <button
                  type="button"
                  onClick={() => onInspect(perfume)}
                  className="text-left hover:text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm cursor-pointer"
                >
                  {perfume.name}
                </button>
              </h2>
            ) : (
              <h3 className="font-headline text-[24px] leading-[30px] font-semibold text-on-surface">
                <button
                  type="button"
                  onClick={() => onInspect(perfume)}
                  className="text-left hover:text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm cursor-pointer"
                >
                  {perfume.name}
                </button>
              </h3>
            )}
            <span className="font-mono text-[13px] leading-[18px] font-medium text-on-surface tabular-nums shrink-0">
              ${perfume.price.toFixed(2)}
            </span>
          </header>
        </div>

        <p className="font-mono text-xs font-medium tracking-[0.2px] text-on-surface-variant">
          {specLine}
        </p>

        <p className="text-sm leading-[22px] text-on-surface-variant flex-1">
          {perfume.shortDescription}
        </p>

        <footer className="pt-2 flex items-center gap-2">
          <button
            type="button"
            onClick={() => onAddToBag(perfume)}
            className="flex-1 inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-full bg-primary text-on-primary font-bold text-sm tracking-[0.25px] hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-colors duration-150 whitespace-nowrap cursor-pointer"
          >
            <ShoppingBag className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
            <span>Add to bag</span>
          </button>

          <button
            type="button"
            onClick={() => onInspect(perfume)}
            className="inline-flex items-center justify-center min-h-[44px] px-3.5 py-2 rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container font-bold text-xs tracking-[0.3px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Notes
          </button>
        </footer>
      </div>
    </article>
  );
}
