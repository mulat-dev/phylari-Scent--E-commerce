import { BRAND_PACK, type BrandPackRecord } from './brandPack';
import { ADDITIONAL_PERFUMES } from './additionalPerfumes';

export type ScentFamily = 'Woody' | 'Floral' | 'Citrus' | 'Amber';
export type Concentration =
  | 'Eau de Parfum'
  | 'Eau de Toilette'
  | 'Eau de Cologne'
  | 'Extrait'
  | 'Parfum'
  | 'Elixir'
  | 'Cologne';

export interface FragranceNote {
  name: string;
  detail: string;
}

export interface BrandHouse extends BrandPackRecord {
  name: string;
  city: string;
  tagline: string;
  imageUrl: string;
}

interface HouseDetail {
  name: string;
  city: string;
  tagline: string;
}

export type FlaconStyle =
  | 'le-labo'
  | 'byredo'
  | 'diptyque'
  | 'jo-malone'
  | 'parfums-de-marly'
  | 'acqua-di-parma';

export interface Perfume {
  id: string;
  brand: string;
  brandOrigin: string;
  name: string;
  family: ScentFamily;
  concentration: Concentration;
  volumeMl: number;
  travelVolumeMl: number;
  price: number;
  travelPrice: number;
  featured: boolean;
  badge?: string;
  image?: string;
  flaconStyle?: FlaconStyle;
  imageAlt: string;
  shortDescription: string;
  story: string;
  searchKeywords: string[];
  longevity: string;
  sillage: string;
  edition: string;
  notes: {
    top: FragranceNote[];
    heart: FragranceNote[];
    base: FragranceNote[];
  };
  packagingNote: string;
}

const LEGACY_HOUSE_DETAILS: HouseDetail[] = [
  {
    name: 'Maison Francis Kurkdjian',
    city: 'Paris, France',
    tagline: 'Luminous crystal extraits & amber-woody icons',
  },
  {
    name: 'Tom Ford',
    city: 'New York, USA',
    tagline: 'Private Blend architectural woods & spiced leather',
  },
  {
    name: 'Chanel',
    city: 'Paris, France',
    tagline: 'Timeless French haute parfumerie & signature classics',
  },
  {
    name: 'Dior',
    city: 'Paris, France',
    tagline: 'Bold aromatic elixirs & couturier florals',
  },
  {
    name: 'Creed',
    city: 'Paris, France',
    tagline: 'Heritage millésime blends & crisp fruit-wood signatures',
  },
  {
    name: 'Yves Saint Laurent',
    city: 'Paris, France',
    tagline: 'Modern Parisian florals in couture gold hardware',
  },
  {
    name: 'Le Labo',
    city: 'New York, USA',
    tagline: 'Cult apothecary woods & hand-labeled icons',
  },
  {
    name: 'Byredo',
    city: 'Stockholm, Sweden',
    tagline: 'Nordic minimalist compositions & memory-driven scents',
  },
  {
    name: 'Diptyque',
    city: 'Paris, France',
    tagline: 'Artistic Parisian storytelling in oval medallions',
  },
  {
    name: 'Jo Malone London',
    city: 'London, UK',
    tagline: 'Layerable British colognes & coastal aromatics',
  },
  {
    name: 'Parfums de Marly',
    city: 'Paris, France',
    tagline: 'Opulent royal-inspired spiced vanilla & oud',
  },
  {
    name: 'Acqua di Parma',
    city: 'Parma, Italy',
    tagline: 'Sunlit Italian citrus colognes since 1916',
  },
  {
    name: 'Gucci',
    city: 'Florence, Italy',
    tagline: 'Modern Italian glamour with bold floral signatures',
  },
  {
    name: 'Versace',
    city: 'Milan, Italy',
    tagline: 'Mediterranean sensuality with iconic designer energy',
  },
  {
    name: 'Giorgio Armani',
    city: 'Milan, Italy',
    tagline: 'Elegant Italian fragrances with refined simplicity',
  },
  {
    name: 'Prada',
    city: 'Milan, Italy',
    tagline: 'Minimalist Italian perfumery with intellectual edge',
  },
  {
    name: 'Dolce & Gabbana',
    city: 'Milan, Italy',
    tagline: 'Sicilian warmth, sensual florals, and bold charisma',
  },
  {
    name: 'Amouage',
    city: 'Muscat, Oman',
    tagline: 'Opulent Omani perfumery with rare resins and florals',
  },
  {
    name: 'Lattafa',
    city: 'Dubai, UAE',
    tagline: 'Rich Middle Eastern fragrances with modern appeal',
  },
  {
    name: 'Armaf',
    city: 'Dubai, UAE',
    tagline: 'Powerful Arabic perfumes with impressive projection',
  },
  {
    name: 'Afnan',
    city: 'Dubai, UAE',
    tagline: 'Affordable Middle Eastern scents with gourmand depth',
  },
  {
    name: 'Montale',
    city: 'Paris, France',
    tagline: 'Long-lasting French-Arabic fragrances with vibrant citrus',
  },
  {
    name: 'Zara',
    city: 'A Coruña, Spain',
    tagline: 'Accessible fashion fragrances with trend-led character',
  },
  {
    name: 'Lancôme',
    city: 'Paris, France',
    tagline: 'French elegance in luminous florals and gourmand accords',
  },
  {
    name: 'Guerlain',
    city: 'Paris, France',
    tagline: 'Historic French perfumery with refined vanilla and flowers',
  },
  {
    name: 'Ralph Lauren',
    city: 'New York, USA',
    tagline: 'American heritage fragrances with crisp aquatic freshness',
  },
  {
    name: 'Lacoste',
    city: 'Paris, France',
    tagline: 'Fresh French fragrances inspired by sport and the white polo',
  },
  {
    name: 'Moschino',
    city: 'Milan, Italy',
    tagline: 'Playful Italian perfumery with bold, provocative character',
  },
  {
    name: 'Jimmy Choo',
    city: 'London, UK',
    tagline: 'Modern British glamour in fresh, sensual fragrances',
  },
  {
    name: 'Zoologist Perfumes',
    city: 'Toronto, Canada',
    tagline: 'Immersive niche fragrances inspired by the animal kingdom',
  },
  {
    name: 'Montblanc',
    city: 'Hamburg, Germany',
    tagline: 'Modern European fragrances with polished woody character',
  },
  {
    name: 'Mancera',
    city: 'Paris, France',
    tagline: 'Long-lasting French-Arabic fragrances with vibrant citrus',
  },
  {
    name: 'Carolina Herrera',
    city: 'New York, USA',
    tagline: 'Glamorous American fragrances with bold couture energy',
  },
  {
    name: 'Michael Kors',
    city: 'New York, USA',
    tagline: 'Sophisticated American fragrances with warm aromatic woods',
  },
  {
    name: 'Coach',
    city: 'New York, USA',
    tagline: 'Contemporary American fragrances with polished urban energy',
  },
  {
    name: 'Burberry',
    city: 'London, UK',
    tagline: 'Modern British fragrances with refined fruity florals',
  },
];

export const BRAND_HOUSES: BrandHouse[] = BRAND_PACK.map((record) => {
  const detailName =
    record.brand === 'Yves Saint Laurent (YSL)' ? 'Yves Saint Laurent' : record.brand;
  const detail = LEGACY_HOUSE_DETAILS.find((house) => house.name === detailName);

  return {
    ...record,
    name: record.brand,
    city: detail?.city ?? 'International',
    tagline:
      detail?.tagline ??
      `Explore ${record.brand} perfume bottles and official photo sources.`,
    imageUrl: `https://tse1.mm.bing.net/th?q=${encodeURIComponent(record.suggestedProductPhotoSearch)}&w=800&h=600&c=7&rs=1&p=0`,
  };
});

export const PERFUMES: Perfume[] = [
  {
    id: 'baccarat-rouge-540',
    brand: 'Maison Francis Kurkdjian',
    brandOrigin: 'Paris, France',
    name: 'Baccarat Rouge 540',
    family: 'Amber',
    concentration: 'Extrait',
    volumeMl: 70,
    travelVolumeMl: 11,
    price: 325,
    travelPrice: 95,
    featured: true,
    badge: 'Bestseller',
    image: '/src/assets/images/brand_baccarat_rouge_1797254344922.jpg',
    imageAlt:
      'Faceted crimson crystal perfume bottle for Maison Francis Kurkdjian Baccarat Rouge 540 on travertine stone',
    shortDescription:
      'Saffron, bitter almond, Egyptian jasmine, and luminous amberwood.',
    story:
      'Maison Francis Kurkdjian’s world-renowned extrait radiates warm saffron threads and Moroccan bitter almond over cedarwood and crystalline ambergris.',
    searchKeywords: ['baccarat', 'rouge', '540', 'mfk', 'kurkdjian', 'saffron', 'amber'],
    longevity: '12+ hours',
    sillage: 'Radiant & iconic',
    edition: 'Extrait de Parfum',
    packagingNote: 'Crimson lacquered crystal flacon with gold plaque and cap.',
    notes: {
      top: [
        { name: 'Saffron', detail: 'Warm spiced radiance' },
        { name: 'Bitter Almond', detail: 'Velvety nutty opening' },
      ],
      heart: [
        { name: 'Egyptian Jasmine', detail: 'Airy golden petals' },
        { name: 'Virginia Cedar', detail: 'Crisp dry timber' },
      ],
      base: [
        { name: 'Ambergris Accord', detail: 'Mineral luminous trail' },
        { name: 'Woody Musk', detail: 'Silky lasting finish' },
      ],
    },
  },
  {
    id: 'oud-wood',
    brand: 'Tom Ford',
    brandOrigin: 'New York, USA',
    name: 'Oud Wood',
    family: 'Woody',
    concentration: 'Eau de Parfum',
    volumeMl: 50,
    travelVolumeMl: 10,
    price: 295,
    travelPrice: 78,
    featured: true,
    badge: 'Private Blend',
    image: '/src/assets/images/brand_oud_wood_1797254342413.jpg',
    imageAlt:
      'Dark smoked brown architectural bottle for Tom Ford Oud Wood with brushed gold label on travertine stone',
    shortDescription:
      'Rare oud wood, smoky rosewood, cardamom, and warm tonka bean.',
    story:
      'One of Tom Ford Private Blend’s defining signatures—exotic oud wood tempered with creamy sandalwood, vetiver, and spiced cardamom for smooth evening sophistication.',
    searchKeywords: ['tom ford', 'oud wood', 'private blend', 'oud', 'sandalwood', 'cardamom'],
    longevity: '8–10 hours',
    sillage: 'Poised & enveloping',
    edition: 'Private Blend',
    packagingNote: 'Smoked architectural Private Blend flacon with gold nameplate.',
    notes: {
      top: [
        { name: 'Rosewood', detail: 'Polished dark wood' },
        { name: 'Cardamom', detail: 'Warm aromatic spice' },
      ],
      heart: [
        { name: 'Oud Wood', detail: 'Smoky resinous core' },
        { name: 'Sandalwood', detail: 'Creamy woody depth' },
      ],
      base: [
        { name: 'Tonka Bean', detail: 'Smooth vanilla warmth' },
        { name: 'Amber & Vetiver', detail: 'Dry tailored finish' },
      ],
    },
  },
  {
    id: 'bleu-de-chanel',
    brand: 'Chanel',
    brandOrigin: 'Paris, France',
    name: 'Bleu de Chanel',
    family: 'Woody',
    concentration: 'Parfum',
    volumeMl: 100,
    travelVolumeMl: 20,
    price: 195,
    travelPrice: 72,
    featured: false,
    badge: 'Iconic',
    image: '/src/assets/images/brand_bleu_chanel_1797254346886.jpg',
    imageAlt:
      'Deep midnight blue square glass bottle for Chanel Bleu de Chanel on travertine stone',
    shortDescription:
      'Zesty lemon peel, aromatic lavender, New Caledonian sandalwood, and cedar.',
    story:
      'Chanel’s timeless woody aromatic Parfum pairs crisp citrus zest and lavender with rich, creamy New Caledonian sandalwood for effortless versatility.',
    searchKeywords: ['chanel', 'bleu', 'bleu de chanel', 'parfum', 'sandalwood', 'woody'],
    longevity: '9–11 hours',
    sillage: 'Refined & magnetic',
    edition: 'Parfum',
    packagingNote: 'Heavy midnight-navy square glass with magnetic cap.',
    notes: {
      top: [
        { name: 'Lemon Zest', detail: 'Crisp sparkling citrus' },
        { name: 'Bergamot & Mint', detail: 'Brisk aromatic lift' },
      ],
      heart: [
        { name: 'Lavender', detail: 'Tailored French herb' },
        { name: 'Geranium & Pineapple', detail: 'Bright clean heart' },
      ],
      base: [
        { name: 'New Caledonian Sandalwood', detail: 'Creamy noble wood' },
        { name: 'Cedar & Amberwood', detail: 'Deep enduring base' },
      ],
    },
  },
  {
    id: 'sauvage-elixir',
    brand: 'Dior',
    brandOrigin: 'Paris, France',
    name: 'Sauvage Elixir',
    family: 'Amber',
    concentration: 'Elixir',
    volumeMl: 60,
    travelVolumeMl: 10,
    price: 185,
    travelPrice: 68,
    featured: false,
    image: '/src/assets/images/brand_sauvage_elixir_1797254346323.jpg',
    imageAlt:
      'Midnight indigo glass bottle with fluted black cap for Dior Sauvage Elixir on limestone',
    shortDescription:
      'Nutmeg, cinnamon bark, Nyons lavender, and rich Haitian vetiver.',
    story:
      'Concentrated like a fine liqueur, Dior Sauvage Elixir intensifies signature freshness with warm nutmeg, cardamom, and deep licorice-woods.',
    searchKeywords: ['dior', 'sauvage', 'elixir', 'lavender', 'spiced', 'vetiver'],
    longevity: '12+ hours',
    sillage: 'Bold & commanding',
    edition: 'Elixir',
    packagingNote: 'Deep midnight-indigo lacquered glass with fluted cap.',
    notes: {
      top: [
        { name: 'Cinnamon & Nutmeg', detail: 'Fiery spiced warmth' },
        { name: 'Grapefruit', detail: 'Crisp tart burst' },
      ],
      heart: [
        { name: 'AOC Lavender', detail: 'Rich herbal structure' },
        { name: 'Cardamom', detail: 'Aromatic intensity' },
      ],
      base: [
        { name: 'Licorice & Sandalwood', detail: 'Dark velvety depth' },
        { name: 'Haitian Vetiver', detail: 'Smoky earth anchor' },
      ],
    },
  },
  {
    id: 'creed-aventus',
    brand: 'Creed',
    brandOrigin: 'Paris, France',
    name: 'Aventus',
    family: 'Citrus',
    concentration: 'Eau de Parfum',
    volumeMl: 100,
    travelVolumeMl: 10,
    price: 495,
    travelPrice: 98,
    featured: false,
    badge: 'Heritage',
    image: '/src/assets/images/brand_creed_aventus_1797254344889.jpg',
    imageAlt:
      'Clear crystal flacon with matte black band and silver crest for Creed Aventus on travertine stone',
    shortDescription:
      'Calabrian bergamot, crisp pineapple, smoky birch tar, and oakmoss.',
    story:
      'Creed’s celebrated fruity-chypre icon marries sparkling pineapple and blackcurrant with smoky birch woods and rich ambergris.',
    searchKeywords: ['creed', 'aventus', 'pineapple', 'birch', 'bergamot', 'oakmoss'],
    longevity: '8–10 hours',
    sillage: 'Crisp & commanding',
    edition: 'Millésime',
    packagingNote: 'Signature Creed flacon wrapped in black crest collar.',
    notes: {
      top: [
        { name: 'Pineapple & Bergamot', detail: 'Juicy sunlit opening' },
        { name: 'Blackcurrant & Apple', detail: 'Crisp fruity lift' },
      ],
      heart: [
        { name: 'Smoky Birch', detail: 'Distinctive dry smoke' },
        { name: 'Patchouli & Jasmine', detail: 'Textured floral depth' },
      ],
      base: [
        { name: 'Oakmoss & Musk', detail: 'Classic chypre base' },
        { name: 'Ambergris & Vanilla', detail: 'Smooth warm finish' },
      ],
    },
  },
  {
    id: 'ysl-libre',
    brand: 'Yves Saint Laurent',
    brandOrigin: 'Paris, France',
    name: 'Libre',
    family: 'Floral',
    concentration: 'Eau de Parfum',
    volumeMl: 50,
    travelVolumeMl: 10,
    price: 160,
    travelPrice: 48,
    featured: false,
    image: '/src/assets/images/brand_ysl_libre_1797254344582.jpg',
    imageAlt:
      'Architectural glass bottle with gold hardware and angled black cap for Yves Saint Laurent Libre on travertine stone',
    shortDescription:
      'French diva lavender, Moroccan orange blossom, and Madagascar vanilla.',
    story:
      'Yves Saint Laurent’s bold floral statement balances cool aromatic lavender with honeyed orange blossom and sensual vanilla.',
    searchKeywords: ['ysl', 'yves saint laurent', 'libre', 'lavender', 'orange blossom', 'vanilla'],
    longevity: '8–10 hours',
    sillage: 'Luminous & couture',
    edition: 'Eau de Parfum',
    packagingNote: 'Couture glass flacon wrapped in gold hardware with angled cap.',
    notes: {
      top: [
        { name: 'Mandarin & Petitgrain', detail: 'Bright citrus zest' },
        { name: 'French Lavender', detail: 'Crisp tailored contrast' },
      ],
      heart: [
        { name: 'Moroccan Orange Blossom', detail: 'Sun-drenched floral' },
        { name: 'Jasmine Sambac', detail: 'Lush white petals' },
      ],
      base: [
        { name: 'Madagascar Vanilla', detail: 'Creamy golden warmth' },
        { name: 'Cedar & Ambergris', detail: 'Modern clean dry-down' },
      ],
    },
  },
  {
    id: 'santal-33',
    brand: 'Le Labo',
    brandOrigin: 'New York, USA',
    name: 'Santal 33',
    family: 'Woody',
    concentration: 'Eau de Parfum',
    volumeMl: 50,
    travelVolumeMl: 15,
    price: 235,
    travelPrice: 98,
    featured: false,
    badge: 'Cult Icon',
    image: 'https://lelabo.ips.photos/lelabo-java/images/skus/050PS33100__PRODUCT_01--IMG_1200--SANTAL33-200129705.jpg',
    flaconStyle: 'le-labo',
    imageAlt: 'Le Labo Santal 33 apothecary glass bottle illustration with signature label',
    shortDescription:
      'Australian sandalwood, Virginia cedarwood, cardamom, violet, and leather.',
    story:
      'Le Labo’s unmistakable downtown classic blends smoky, dry sandalwood and papyrus with spicy cardamom, iris, and soft worn leather.',
    searchKeywords: ['le labo', 'santal 33', 'santal', 'sandalwood', 'cedar', 'leather'],
    longevity: '10+ hours',
    sillage: 'Signature & unmistakable',
    edition: 'Classic Apothecary',
    packagingNote: 'Clear glass apothecary bottle with hand-stamped paper label.',
    notes: {
      top: [
        { name: 'Cardamom', detail: 'Dry spiced spark' },
        { name: 'Violet & Iris', detail: 'Powdery soft edge' },
      ],
      heart: [
        { name: 'Australian Sandalwood', detail: 'Creamy dry timber' },
        { name: 'Papyrus', detail: 'Crisp woody paper' },
      ],
      base: [
        { name: 'Virginia Cedarwood', detail: 'Warm smoked core' },
        { name: 'Leather & Ambrox', detail: 'Supple skin trail' },
      ],
    },
  },
  {
    id: 'gypsy-water',
    brand: 'Byredo',
    brandOrigin: 'Stockholm, Sweden',
    name: 'Gypsy Water',
    family: 'Woody',
    concentration: 'Eau de Parfum',
    volumeMl: 50,
    travelVolumeMl: 12,
    price: 225,
    travelPrice: 82,
    featured: false,
    image: 'https://www.byredo.com/cdn-cgi/image/format=auto,quality=70/https://www.byredo.com/media/catalog/product/cache/74c1057f7991b4edb2bc7bdaa94de933/8/0/806014_1_full_no.jpg',
    flaconStyle: 'byredo',
    imageAlt: 'Byredo Gypsy Water minimalist cylindrical glass bottle with dome black cap illustration',
    shortDescription:
      'Juniper berries, pine needles, incense smoke, and creamy vanilla.',
    story:
      'Byredo’s most beloved woody scent opens with fresh lemon and juniper over pine-needle forest air, softening into smoky incense and warm vanilla.',
    searchKeywords: ['byredo', 'gypsy water', 'juniper', 'pine', 'vanilla', 'incense'],
    longevity: '6–8 hours',
    sillage: 'Airy & evocative',
    edition: 'Eau de Parfum',
    packagingNote: 'Rounded apothecary glass with magnetic matte black dome cap.',
    notes: {
      top: [
        { name: 'Bergamot & Lemon', detail: 'Crisp sunlit opening' },
        { name: 'Juniper Berries', detail: 'Gin-bright forest air' },
      ],
      heart: [
        { name: 'Pine Needles', detail: 'Cool green resin' },
        { name: 'Incense & Orris', detail: 'Velvety smoke' },
      ],
      base: [
        { name: 'Vanilla & Sandalwood', detail: 'Creamy warm comfort' },
        { name: 'Amber', detail: 'Golden skin trail' },
      ],
    },
  },
  {
    id: 'philosykos',
    brand: 'Diptyque',
    brandOrigin: 'Paris, France',
    name: 'Philosykos',
    family: 'Floral',
    concentration: 'Eau de Parfum',
    volumeMl: 75,
    travelVolumeMl: 10,
    price: 230,
    travelPrice: 62,
    featured: false,
    image: 'https://cdn.shopify.com/s/files/1/0932/6392/1500/files/diptyque-philosykos-eau-de-parfum-PHILOP75CV1_front.webp?v=1759145433',
    flaconStyle: 'diptyque',
    imageAlt: 'Diptyque Philosykos glass bottle with oval label illustration',
    shortDescription:
      'Whole Greek fig tree—crushed green fig leaf, milky sap, and white cedar.',
    story:
      'Diptyque’s tribute to a sun-baked Mount Pelion orchard captures the entire fig tree from crisp green leaf and ripe fruit to sun-warmed bark.',
    searchKeywords: ['diptyque', 'philosykos', 'fig', 'fig leaf', 'cedar', 'green'],
    longevity: '6–8 hours',
    sillage: 'Natural & serene',
    edition: 'Oval Medallion',
    packagingNote: 'Thick sculpted glass with Diptyque’s illustrated oval crest.',
    notes: {
      top: [
        { name: 'Green Fig Leaf', detail: 'Verdant crushed stems' },
        { name: 'Fresh Fig', detail: 'Sun-ripened pulp' },
      ],
      heart: [
        { name: 'Fig Sap & Coconut', detail: 'Milky botanical sheen' },
        { name: 'Black Pepper', detail: 'Subtle crisp spark' },
      ],
      base: [
        { name: 'Fig Tree Wood', detail: 'Dry sun-bleached bark' },
        { name: 'White Cedar', detail: 'Clean airy finish' },
      ],
    },
  },
  {
    id: 'wood-sage-sea-salt',
    brand: 'Jo Malone London',
    brandOrigin: 'London, UK',
    name: 'Wood Sage & Sea Salt',
    family: 'Citrus',
    concentration: 'Cologne',
    volumeMl: 100,
    travelVolumeMl: 30,
    price: 165,
    travelPrice: 85,
    featured: false,
    image: 'https://www.jomalone.com/media/export/cms/products/1000x1000/jo_sku_L41501_1000x1000_0.png',
    flaconStyle: 'jo-malone',
    imageAlt: 'Jo Malone London Wood Sage & Sea Salt crystal bottle with silver sphere cap illustration',
    shortDescription:
      'Ambrette seed, crisp mineral sea salt, and windswept aromatic sage.',
    story:
      'Jo Malone London’s signature British coastal scent pairs lively mineral sea spray with woody, earthy sage—made to wear solo or layered.',
    searchKeywords: ['jo malone', 'wood sage', 'sea salt', 'cologne', 'mineral', 'coastal'],
    longevity: '5–7 hours',
    sillage: 'Fresh & breezy',
    edition: 'Signature Cologne',
    packagingNote: 'Classic rectangular glass topped with a polished silver sphere cap.',
    notes: {
      top: [
        { name: 'Ambrette Seed', detail: 'Soft textured lift' },
        { name: 'Grapefruit', detail: 'Crisp coastal mist' },
      ],
      heart: [
        { name: 'Sea Salt', detail: 'Mineral ocean spray' },
        { name: 'Red Algae', detail: 'Clean aquatic depth' },
      ],
      base: [
        { name: 'Woody Sage', detail: 'Earthy aromatic herb' },
        { name: 'Driftwood', detail: 'Sun-dried shoreline' },
      ],
    },
  },
  {
    id: 'pdm-layton',
    brand: 'Parfums de Marly',
    brandOrigin: 'Paris, France',
    name: 'Layton',
    family: 'Amber',
    concentration: 'Eau de Parfum',
    volumeMl: 125,
    travelVolumeMl: 10,
    price: 365,
    travelPrice: 75,
    featured: false,
    badge: 'House Favorite',
    image: 'https://cdn.shopify.com/s/files/1/0525/0239/7079/files/LAYTON-PERFUME-125-PACK1-1X1_CENTERED_3_ff589b84-1e01-491c-a2da-2b46bad5df52.png?v=1759501471',
    flaconStyle: 'parfums-de-marly',
    imageAlt: 'Parfums de Marly Layton royal navy embossed bottle illustration',
    shortDescription:
      'Crisp apple, aromatic lavender, cardamom, guaiac wood, and spiced vanilla.',
    story:
      'Parfums de Marly’s regal amber-floral opens with bright apple and bergamot before plunging into spiced cardamom, woods, and velvety vanilla.',
    searchKeywords: ['parfums de marly', 'layton', 'pdm', 'vanilla', 'apple', 'cardamom'],
    longevity: '10–12 hours',
    sillage: 'Opulent & captivating',
    edition: 'Royal Reserve',
    packagingNote: 'Matte navy sculpted flacon with embossed crest and pewter cap.',
    notes: {
      top: [
        { name: 'Crisp Apple & Bergamot', detail: 'Vibrant fresh spark' },
        { name: 'Lavender', detail: 'Aristocratic poise' },
      ],
      heart: [
        { name: 'Jasmine & Violet', detail: 'Smooth floral heart' },
        { name: 'Geranium', detail: 'Crisp spiced edge' },
      ],
      base: [
        { name: 'Bourbon Vanilla', detail: 'Rich golden sweetness' },
        { name: 'Guaiac Wood & Cardamom', detail: 'Warm spiced trail' },
      ],
    },
  },
  {
    id: 'acqua-di-parma-colonia',
    brand: 'Acqua di Parma',
    brandOrigin: 'Parma, Italy',
    name: 'Colonia',
    family: 'Citrus',
    concentration: 'Cologne',
    volumeMl: 100,
    travelVolumeMl: 20,
    price: 210,
    travelPrice: 74,
    featured: false,
    image: 'https://www.acquadiparma.com/on/demandware.static/-/Sites-adp-master-catalog/default/dw10b9a185/images/hi-res-1/ADPADP082806-100ML.master.1.H1.jpg',
    flaconStyle: 'acqua-di-parma',
    imageAlt: 'Acqua di Parma Colonia Art Deco glass bottle with saffron yellow label illustration',
    shortDescription:
      'Sicilian citrus fruits, rosemary, Tuscan lavender, and vetiver.',
    story:
      'Handcrafted since 1916, Acqua di Parma Colonia embodies sunlit Italian elegance with golden Sicilian citruses, crisp rosemary, and warm sandalwood.',
    searchKeywords: ['acqua di parma', 'colonia', 'citrus', 'italian', 'rosemary', 'bergamot'],
    longevity: '5–7 hours',
    sillage: 'Sunlit & classic',
    edition: 'Art Deco 1916',
    packagingNote: 'Iconic Art Deco cylinder with saffron-yellow crest and Bakelite cap.',
    notes: {
      top: [
        { name: 'Sicilian Lemon & Bergamot', detail: 'Golden Italian zest' },
        { name: 'Sweet Orange', detail: 'Sun-warmed brightness' },
      ],
      heart: [
        { name: 'Lavender & Rosemary', detail: 'Crisp Mediterranean herbs' },
        { name: 'Verbena & Damask Rose', detail: 'Refined floral lift' },
      ],
      base: [
        { name: 'Vetiver & Sandalwood', detail: 'Clean tailored wood' },
        { name: 'Patchouli', detail: 'Classic Italian depth' },
      ],
    },
  },
  ...ADDITIONAL_PERFUMES,
];

