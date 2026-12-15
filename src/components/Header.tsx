import { Search, ShoppingBag, X } from 'lucide-react';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  cartCount: number;
  onOpenCart: () => void;
  activeNav: 'fragrances' | 'brands' | 'boutique';
  onNavClick: (section: 'fragrances' | 'brands' | 'boutique') => void;
  openCartButtonRef: React.RefObject<HTMLButtonElement | null>;
}

export function Header({
  searchQuery,
  onSearchChange,
  cartCount,
  onOpenCart,
  activeNav,
  onNavClick,
  openCartButtonRef,
}: HeaderProps) {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-full focus:bg-primary focus:text-on-primary focus:font-bold focus:text-sm focus:ring-2 focus:ring-primary focus:ring-offset-2"
      >
        Skip to fragrances
      </a>

      {/* Primary Header */}
      <header className="sticky top-0 z-30 bg-surface/95 backdrop-blur-sm border-b border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-6 py-4 flex flex-wrap md:flex-nowrap items-center justify-between gap-4 md:gap-8">
          <div className="flex items-center gap-8">
            <a
              href="#main-content"
              onClick={() => onNavClick('fragrances')}
              className="flex items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
            >
              <img
                src="/assets/aistudio/image_e7dd7fec.png"
                alt="Phylari Scent logo"
                className="w-11 h-11 rounded-lg object-cover border border-outline-variant bg-[#121212] shrink-0"
              />
              <span className="font-headline text-[26px] leading-[32px] font-semibold text-on-surface tracking-tight">
                Phylari Scent
              </span>
            </a>

            <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
              <a
                href="#catalog-section"
                onClick={() => onNavClick('fragrances')}
                className={`text-sm font-semibold tracking-[0.25px] whitespace-nowrap shrink-0 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-150 ${
                  activeNav === 'fragrances'
                    ? 'text-on-surface underline decoration-secondary decoration-2 underline-offset-4'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Fragrances
              </a>
              <a
                href="#brands"
                onClick={() => onNavClick('brands')}
                className={`text-sm font-semibold tracking-[0.25px] whitespace-nowrap shrink-0 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-150 ${
                  activeNav === 'brands'
                    ? 'text-on-surface underline decoration-secondary decoration-2 underline-offset-4'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Brands
              </a>
              <a
                href="#boutique"
                onClick={() => onNavClick('boutique')}
                className={`text-sm font-semibold tracking-[0.25px] whitespace-nowrap shrink-0 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-150 ${
                  activeNav === 'boutique'
                    ? 'text-on-surface underline decoration-secondary decoration-2 underline-offset-4'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Our Boutique
              </a>
            </nav>
          </div>

          <div className="flex items-center gap-4 w-full md:w-auto justify-end">
            <div className="relative flex-1 md:w-64 md:flex-none">
              <label htmlFor="desktop-search" className="sr-only">
                Search brand, fragrance, or note
              </label>
              <Search
                className="w-[18px] h-[18px] text-outline absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="desktop-search"
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search brand, scent, or note..."
                className="min-h-[44px] w-full pl-10 pr-9 py-2 rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary placeholder:text-outline text-sm"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 inline-flex items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <button
              ref={openCartButtonRef}
              type="button"
              onClick={onOpenCart}
              aria-haspopup="dialog"
              aria-controls="cart-drawer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2 rounded-full bg-primary text-on-primary font-bold text-sm tracking-[0.25px] hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBag className="w-[18px] h-[18px]" aria-hidden="true" />
              <span>Bag</span>
              <span className="inline-flex items-center justify-center min-w-6 h-6 px-1.5 rounded-full bg-surface-container-lowest text-primary font-mono text-xs font-medium tabular-nums">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
