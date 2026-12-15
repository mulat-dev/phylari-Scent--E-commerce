import { ArrowRight, Check } from 'lucide-react';
import { BRAND_HOUSES, PERFUMES } from '../data/perfumes';

interface BrandsSectionProps {
  selectedBrand: string;
  onSelectBrand: (brandName: string) => void;
}

export function BrandsSection({ selectedBrand, onSelectBrand }: BrandsSectionProps) {
  return (
    <section
      id="brands"
      aria-label="Curated perfume brands and boutique services"
      className="border-t border-outline-variant pt-12 flex flex-col gap-12 scroll-mt-24"
    >
      <div className="flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl flex flex-col gap-1.5">
            <h2 className="font-headline text-[30px] leading-[36px] font-semibold text-on-surface text-balance">
              Featured Perfume Houses
            </h2>
            <p className="text-sm leading-[22px] text-on-surface-variant">
              Select a brand below to shop its signature scents stocked at Phylari Scent.
            </p>
          </div>

          {selectedBrand !== 'All' && (
            <button
              type="button"
              onClick={() => onSelectBrand('All')}
              className="self-start md:self-auto text-xs font-bold tracking-[0.3px] text-secondary underline hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm cursor-pointer"
            >
              Show all brands
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {BRAND_HOUSES.map((house) => {
            const isSelected = selectedBrand === house.name;
            const brandName =
              house.name === 'Yves Saint Laurent (YSL)'
                ? 'Yves Saint Laurent'
                : house.name;
            const perfume = PERFUMES.find((item) => item.brand === brandName);
            const photoUrl = perfume?.image ?? house.imageUrl;
            return (
              <div
                key={house.number}
                className={`group overflow-hidden rounded-2xl border transition-all duration-150 flex flex-col ${
                  isSelected
                    ? 'bg-primary text-on-primary border-primary'
                    : 'bg-surface-container-lowest text-on-surface border-outline-variant hover:border-secondary hover:bg-surface-container-low'
                }`}
              >
                <button
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onSelectBrand(isSelected ? 'All' : house.name)}
                  className="w-full text-left flex flex-col flex-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary cursor-pointer"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-surface-container">
                    <img
                      src={photoUrl}
                      alt={`${house.name} perfume bottle`}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      onError={(event) => {
                        event.currentTarget.onerror = null;
                        event.currentTarget.src = house.imageUrl;
                      }}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
                    />
                    <div
                      className={`absolute inset-0 ${
                        isSelected
                          ? 'bg-primary/20'
                          : 'bg-gradient-to-t from-black/45 via-transparent to-transparent'
                      }`}
                      aria-hidden="true"
                    />
                  </div>

                  <div className="p-5 flex flex-col justify-between gap-3 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex flex-col gap-0.5">
                        <span
                          className={`font-headline text-[22px] leading-[28px] font-semibold ${
                            isSelected ? 'text-on-primary' : 'text-on-surface'
                          }`}
                        >
                          {house.name}
                        </span>
                        <span
                          className={`font-mono text-[11px] ${
                            isSelected ? 'text-on-primary/80' : 'text-secondary'
                          }`}
                        >
                          {house.city}
                        </span>
                      </div>

                      {isSelected ? (
                        <Check className="w-4 h-4 text-on-primary shrink-0 mt-1" aria-hidden="true" />
                      ) : (
                        <ArrowRight
                          className="w-4 h-4 text-on-surface-variant group-hover:translate-x-0.5 transition-transform shrink-0 mt-1"
                          aria-hidden="true"
                        />
                      )}
                    </div>

                    <p
                      className={`text-xs leading-[18px] ${
                        isSelected ? 'text-on-primary/85' : 'text-on-surface-variant'
                      }`}
                    >
                      {house.tagline}
                    </p>
                  </div>
                </button>

                <a
                  href={house.imageSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={house.suggestedProductPhotoSearch}
                  className={`px-5 pb-4 text-xs font-bold tracking-[0.2px] underline ${
                    isSelected
                      ? 'text-on-primary/85 hover:text-on-primary'
                      : 'text-secondary hover:text-on-surface'
                  }`}
                >
                  Photo search · #{house.number}
                </a>
              </div>
            );
          })}
        </div>
      </div>

      <div id="boutique" className="grid grid-cols-1 md:grid-cols-3 gap-6 scroll-mt-24">
        <div className="p-6 rounded-2xl bg-surface-container-low border border-outline-variant flex flex-col gap-2">
          <span className="font-mono text-xs font-medium text-secondary">01 · AUTHENTICITY</span>
          <h3 className="font-headline text-[22px] leading-[28px] font-semibold text-on-surface">
            Authorized brand stockist
          </h3>
          <p className="text-sm leading-[22px] text-on-surface-variant">
            Every bottle is sourced directly from our partner perfume houses and delivered sealed in its original flacon and box.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-surface-container-low border border-outline-variant flex flex-col gap-2">
          <span className="font-mono text-xs font-medium text-secondary">02 · DISCOVERY</span>
          <h3 className="font-headline text-[22px] leading-[28px] font-semibold text-on-surface">
            Complimentary sample vial
          </h3>
          <p className="text-sm leading-[22px] text-on-surface-variant">
            Choose a free 2 ml discovery vial from any brand in our boutique with every 50 ml bottle order.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-surface-container-low border border-outline-variant flex flex-col gap-2">
          <span className="font-mono text-xs font-medium text-secondary">03 · PACKAGING</span>
          <h3 className="font-headline text-[22px] leading-[28px] font-semibold text-on-surface">
            Boutique presentation
          </h3>
          <p className="text-sm leading-[22px] text-on-surface-variant">
            Orders arrive cushioned in Phylari Scent tissue wrapping with climate-protected, carbon-neutral courier shipping.
          </p>
        </div>
      </div>
    </section>
  );
}
