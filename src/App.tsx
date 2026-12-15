import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Check, SearchX } from 'lucide-react';
import { BrandsSection } from './components/BrandsSection';
import { CartDrawer, type CartItem } from './components/CartDrawer';
import { Header } from './components/Header';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import {
  BRAND_HOUSES,
  PERFUMES,
  type Concentration,
  type Perfume,
  type ScentFamily,
} from './data/perfumes';

type SortOption = 'featured' | 'price-asc' | 'price-desc';
type FamilyFilter = 'All' | ScentFamily;
type ConcentrationFilter = 'All' | Concentration;

const CART_STORAGE_KEY = 'phylari_scent_bag_v2';

const DEFAULT_CART: CartItem[] = [
  { perfumeId: 'baccarat-rouge-540', sizeType: 'full', qty: 1 },
  { perfumeId: 'oud-wood', sizeType: 'full', qty: 1 },
];

const FAMILY_OPTIONS: { value: FamilyFilter; label: string }[] = [
  { value: 'All', label: 'All scents' },
  { value: 'Woody', label: 'Woody' },
  { value: 'Floral', label: 'Floral' },
  { value: 'Citrus', label: 'Citrus' },
  { value: 'Amber', label: 'Amber' },
];

export default function App() {
  const [selectedFamily, setSelectedFamily] = useState<FamilyFilter>('All');
  const [selectedBrand, setSelectedBrand] = useState<string>('All');
  const [concentration, setConcentration] = useState<ConcentrationFilter>('All');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeNav, setActiveNav] = useState<'fragrances' | 'brands' | 'boutique'>('fragrances');

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Fall back to default initial bag
    }
    return DEFAULT_CART;
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [inspectedPerfume, setInspectedPerfume] = useState<Perfume | null>(null);
  const openCartBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  const filteredPerfumes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const matched = PERFUMES.filter((p) => {
      const matchFamily = selectedFamily === 'All' || p.family === selectedFamily;
      const selectedBrandName =
        selectedBrand === 'Yves Saint Laurent (YSL)'
          ? 'Yves Saint Laurent'
          : selectedBrand;
      const matchBrand = selectedBrand === 'All' || p.brand === selectedBrandName;
      const matchConc = concentration === 'All' || p.concentration === concentration;
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.family.toLowerCase().includes(q) ||
        p.searchKeywords.some((kw) => kw.toLowerCase().includes(q));

      return matchFamily && matchBrand && matchConc && matchQuery;
    });

    if (sortBy === 'price-asc') {
      return [...matched].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...matched].sort((a, b) => b.price - a.price);
    }
    return matched;
  }, [selectedFamily, selectedBrand, concentration, searchQuery, sortBy]);

  const hasActiveFilter =
    selectedFamily !== 'All' ||
    selectedBrand !== 'All' ||
    concentration !== 'All' ||
    searchQuery.trim().length > 0;

  const totalBagCount = cart.reduce((sum, item) => sum + item.qty, 0);

  const resetAllFilters = () => {
    setSelectedFamily('All');
    setSelectedBrand('All');
    setConcentration('All');
    setSearchQuery('');
    setSortBy('featured');
  };

  const handleAddToBag = (perfume: Perfume, sizeType: 'full' | 'travel' = 'full') => {
    setCart((prev) => {
      const existing = prev.find(
        (item) => item.perfumeId === perfume.id && item.sizeType === sizeType
      );
      if (existing) {
        return prev.map((item) =>
          item.perfumeId === perfume.id && item.sizeType === sizeType
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      }
      return [...prev, { perfumeId: perfume.id, sizeType, qty: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQty = (perfumeId: string, sizeType: 'full' | 'travel', delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.perfumeId === perfumeId && item.sizeType === sizeType
            ? { ...item, qty: item.qty + delta }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemoveItem = (perfumeId: string, sizeType: 'full' | 'travel') => {
    setCart((prev) =>
      prev.filter((item) => !(item.perfumeId === perfumeId && item.sizeType === sizeType))
    );
  };

  const handleSelectBrandFromGrid = (brandName: string) => {
    setSelectedBrand(brandName);
    if (brandName !== 'All') {
      const target = document.getElementById('catalog-section');
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const featuredPerfumes =
    sortBy === 'featured' ? filteredPerfumes.filter((p) => p.featured) : [];
  const catalogGridPerfumes =
    sortBy === 'featured' ? filteredPerfumes.filter((p) => !p.featured) : filteredPerfumes;

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        cartCount={totalBagCount}
        onOpenCart={() => setIsCartOpen(true)}
        activeNav={activeNav}
        onNavClick={setActiveNav}
        openCartButtonRef={openCartBtnRef}
      />

      <main
        id="main-content"
        className="flex-1 max-w-[1280px] w-full mx-auto px-6 py-12 flex flex-col gap-12"
      >
        {/* Editorial Hero */}
        <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-b border-outline-variant pb-8">
          <div className="max-w-2xl flex flex-col gap-2.5">
            <span className="font-mono text-xs font-medium uppercase tracking-[0.6px] text-secondary">
              Multi-Brand Luxury Perfumery
            </span>
            <h1 className="font-headline text-[34px] sm:text-[48px] leading-[1.12] tracking-[-0.5px] font-semibold text-on-surface text-balance">
              Iconic fragrances from the world’s finest houses.
            </h1>
            <p className="text-base leading-[24px] text-on-surface-variant text-pretty">
              Shop signature releases from Maison Francis Kurkdjian, Tom Ford, Chanel, Dior, Creed, Le Labo, Byredo, Diptyque, and more—all authenticated in one boutique.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-3 shrink-0">
            <div className="flex items-center gap-3 text-xs text-on-surface-variant">
              <span>{BRAND_HOUSES.length} Iconic Houses</span>
              <span aria-hidden="true">·</span>
              <span>Travel &amp; Full Sizes</span>
              <span aria-hidden="true">·</span>
              <span>100% Authentic</span>
            </div>
            <a
              href="#brands"
              onClick={() => setActiveNav('brands')}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2 rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface hover:border-secondary hover:bg-surface-container-low font-bold text-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap"
            >
              <span>Browse all {BRAND_HOUSES.length} brands</span>
              <ArrowRight className="w-4 h-4 text-secondary" aria-hidden="true" />
            </a>
          </div>
        </section>

        {/* Filter & Sort Bar */}
        <section
          id="catalog-section"
          aria-label="Catalog filters"
          className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 scroll-mt-24"
        >
          {/* Scent Family Filter Buttons */}
          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter by scent family"
          >
            {FAMILY_OPTIONS.map((option) => {
              const active = selectedFamily === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedFamily(option.value)}
                  className={`inline-flex items-center gap-1.5 min-h-[40px] px-4 py-1.5 rounded-full font-bold text-sm tracking-[0.25px] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container-lowest text-on-surface border border-outline-variant hover:bg-surface-container'
                  }`}
                >
                  {active && <Check className="w-4 h-4 shrink-0" aria-hidden="true" />}
                  <span>{option.label}</span>
                </button>
              );
            })}
          </div>

          {/* Brand, Concentration & Sort Controls */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <label
                htmlFor="brand-select"
                className="font-bold text-xs tracking-[0.3px] text-on-surface-variant whitespace-nowrap"
              >
                Brand
              </label>
              <select
                id="brand-select"
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="min-h-[44px] pl-4 pr-8 py-2 rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary text-sm cursor-pointer"
              >
                <option value="All">All brands</option>
                {BRAND_HOUSES.map((house) => (
                  <option key={house.number} value={house.name}>
                    {house.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <label
                htmlFor="concentration-select"
                className="font-bold text-xs tracking-[0.3px] text-on-surface-variant whitespace-nowrap"
              >
                Intensity
              </label>
              <select
                id="concentration-select"
                value={concentration}
                onChange={(e) => setConcentration(e.target.value as ConcentrationFilter)}
                className="min-h-[44px] pl-4 pr-8 py-2 rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary text-sm cursor-pointer"
              >
                <option value="All">All intensities</option>
                <option value="Eau de Parfum">Eau de Parfum</option>
                <option value="Extrait">Extrait de Parfum</option>
                <option value="Parfum">Parfum</option>
                <option value="Elixir">Elixir</option>
                <option value="Cologne">Cologne</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <label
                htmlFor="sort-select"
                className="font-bold text-xs tracking-[0.3px] text-on-surface-variant whitespace-nowrap"
              >
                Sort
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="min-h-[44px] pl-4 pr-8 py-2 rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary text-sm cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to high</option>
                <option value="price-desc">Price: High to low</option>
              </select>
            </div>
          </div>
        </section>

        {/* Live Status Region */}
        <div
          id="catalog-status"
          aria-live="polite"
          className="flex items-center justify-between text-sm text-on-surface-variant -mt-6"
        >
          <span>
            Showing <span className="tabular-nums font-medium">{filteredPerfumes.length}</span> of{' '}
            <span className="tabular-nums">{PERFUMES.length}</span> brand fragrances
          </span>
          {hasActiveFilter && (
            <button
              type="button"
              onClick={resetAllFilters}
              className="font-bold text-xs tracking-[0.3px] text-secondary underline hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm cursor-pointer"
            >
              Clear all filters
            </button>
          )}
        </div>

        {/* Empty State */}
        {filteredPerfumes.length === 0 ? (
          <section
            aria-label="No matching fragrances"
            className="flex flex-col items-center text-center py-12 px-6 rounded-2xl bg-surface-container-low border border-outline-variant gap-4"
          >
            <SearchX className="w-10 h-10 text-outline" aria-hidden="true" />
            <div className="flex flex-col gap-1.5 max-w-md">
              <h2 className="font-headline text-[26px] leading-[32px] font-semibold text-on-surface">
                No fragrances match your filters
              </h2>
              <p className="text-sm leading-[22px] text-on-surface-variant">
                Try clearing your brand, scent family, or search terms to browse all fragrances stocked at Phylari Scent.
              </p>
            </div>
            <button
              type="button"
              onClick={resetAllFilters}
              className="inline-flex items-center justify-center min-h-[44px] px-6 py-2 rounded-full bg-surface-container-lowest text-primary border border-primary font-bold text-sm hover:bg-secondary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-colors duration-150 cursor-pointer"
            >
              Reset all filters
            </button>
          </section>
        ) : (
          <div className="flex flex-col gap-12">
            {featuredPerfumes.length > 0 && (
              <section
                id="featured-duo"
                aria-label="Featured fragrances"
                className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch"
              >
                {featuredPerfumes.map((perfume) => (
                  <ProductCard
                    key={perfume.id}
                    perfume={perfume}
                    featured
                    onAddToBag={(p) => handleAddToBag(p, 'full')}
                    onInspect={setInspectedPerfume}
                  />
                ))}
              </section>
            )}

            {catalogGridPerfumes.length > 0 && (
              <section
                id="catalog-grid"
                aria-label="Full fragrance collection"
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch"
              >
                {catalogGridPerfumes.map((perfume) => (
                  <ProductCard
                    key={perfume.id}
                    perfume={perfume}
                    onAddToBag={(p) => handleAddToBag(p, 'full')}
                    onInspect={setInspectedPerfume}
                  />
                ))}
              </section>
            )}
          </div>
        )}

        <BrandsSection
          selectedBrand={selectedBrand}
          onSelectBrand={handleSelectBrandFromGrid}
        />
      </main>

      {/* Footer */}
      <footer
        id="boutique-footer"
        className="border-t border-outline-variant bg-surface-container-low mt-auto"
      >
        <div className="max-w-[1280px] mx-auto px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <img
              src="/assets/aistudio/image_e7dd7fec.png"
              alt="Phylari Scent logo"
              className="w-11 h-11 rounded-lg object-cover border border-outline-variant bg-[#121212] shrink-0"
            />
            <div className="flex flex-col gap-0.5">
              <span className="font-headline text-[26px] leading-[32px] font-semibold text-on-surface">
                Phylari Scent
              </span>
              <p className="text-sm text-on-surface-variant">
                Curated multi-brand perfume boutique · Authentic designer &amp; niche fragrances
              </p>
            </div>
          </div>
          <span className="font-mono text-xs font-medium tracking-[0.2px] text-on-surface-variant">
            PHYLARI SCENT · CURATED COLLECTION 2026
          </span>
        </div>
      </footer>

      <ProductDetailModal
        perfume={inspectedPerfume}
        onClose={() => setInspectedPerfume(null)}
        onAddToBag={handleAddToBag}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
        returnFocusRef={openCartBtnRef}
      />
    </div>
  );
}
