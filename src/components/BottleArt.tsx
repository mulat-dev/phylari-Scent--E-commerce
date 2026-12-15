import type { FlaconStyle } from '../data/perfumes';

interface BottleArtProps {
  style: FlaconStyle;
  brand: string;
  name: string;
}

export function BottleArt({ style, brand, name }: BottleArtProps) {
  switch (style) {
    case 'le-labo':
      return (
        <div className="w-full h-full bg-gradient-to-b from-[#EDEAE2] via-[#E5E1D7] to-[#D8D3C7] flex items-center justify-center p-4">
          <svg
            viewBox="0 0 320 240"
            className="w-full h-full max-w-[260px]"
            role="img"
            aria-label={`${brand} ${name} bottle`}
          >
            {/* Travertine Pedestal */}
            <rect x="44" y="198" width="232" height="22" rx="2" fill="#D5CFC2" />
            <rect x="44" y="198" width="232" height="4" fill="#E6E1D6" />
            <ellipse cx="160" cy="198" rx="46" ry="5" fill="#000000" opacity="0.12" />

            {/* Cap */}
            <rect x="139" y="26" width="42" height="26" rx="3" fill="#B8B6B0" />
            <rect x="142" y="26" width="12" height="26" fill="#D8D6D0" opacity="0.55" />
            <rect x="147" y="52" width="26" height="8" fill="#8C8982" />

            {/* Cylinder Glass Body */}
            <rect
              x="114"
              y="60"
              width="92"
              height="136"
              rx="14"
              fill="#F7F4EC"
              stroke="#9E998E"
              strokeWidth="1.5"
            />
            <rect x="120" y="70" width="80" height="118" rx="8" fill="#E8DCC2" opacity="0.55" />
            <rect x="122" y="66" width="10" height="122" rx="4" fill="#FFFFFF" opacity="0.6" />

            {/* Iconic Typewriter Paper Label */}
            <rect
              x="120"
              y="90"
              width="80"
              height="82"
              fill="#FCFBF7"
              stroke="#C9C4B8"
              strokeWidth="1"
            />
            <text
              x="160"
              y="108"
              textAnchor="middle"
              fill="#141414"
              fontSize="10"
              fontFamily="IBM Plex Mono, monospace"
              fontWeight="600"
              letterSpacing="1"
            >
              SANTAL 33
            </text>
            <line x1="130" y1="115" x2="190" y2="115" stroke="#141414" strokeWidth="0.6" />
            <text
              x="160"
              y="129"
              textAnchor="middle"
              fill="#4F4D49"
              fontSize="6.5"
              fontFamily="IBM Plex Mono, monospace"
            >
              eau de parfum
            </text>
            <text
              x="160"
              y="141"
              textAnchor="middle"
              fill="#4F4D49"
              fontSize="6"
              fontFamily="IBM Plex Mono, monospace"
            >
              50 ml / 1.7 FL.OZ.
            </text>
            <text
              x="160"
              y="162"
              textAnchor="middle"
              fill="#141414"
              fontSize="7"
              fontFamily="IBM Plex Mono, monospace"
              fontWeight="600"
              letterSpacing="1.2"
            >
              LE LABO
            </text>
          </svg>
        </div>
      );

    case 'byredo':
      return (
        <div className="w-full h-full bg-gradient-to-b from-[#F2F0EC] via-[#EAE7E0] to-[#DDD8CE] flex items-center justify-center p-4">
          <svg
            viewBox="0 0 320 240"
            className="w-full h-full max-w-[260px]"
            role="img"
            aria-label={`${brand} ${name} bottle`}
          >
            <rect x="44" y="198" width="232" height="22" rx="2" fill="#D5CFC2" />
            <rect x="44" y="198" width="232" height="4" fill="#E6E1D6" />
            <ellipse cx="160" cy="198" rx="46" ry="5" fill="#000000" opacity="0.12" />

            {/* Magnetic Dome Black Cap */}
            <path d="M138 66 V42 C138 26 182 26 182 42 V66 Z" fill="#181818" />
            <path d="M144 64 V44 C144 34 152 32 152 44 V64 Z" fill="#353535" opacity="0.6" />

            {/* Rounded Bottle */}
            <rect
              x="114"
              y="66"
              width="92"
              height="130"
              rx="22"
              fill="#FAF9F5"
              stroke="#B2AEA4"
              strokeWidth="1.5"
            />
            <rect x="120" y="76" width="80" height="110" rx="16" fill="#EFE8D4" opacity="0.6" />
            <rect x="124" y="74" width="9" height="112" rx="4" fill="#FFFFFF" opacity="0.7" />

            {/* Crisp White Minimal Label */}
            <rect
              x="124"
              y="98"
              width="72"
              height="74"
              fill="#FFFFFF"
              stroke="#E2DFD7"
              strokeWidth="1"
            />
            <text
              x="160"
              y="118"
              textAnchor="middle"
              fill="#141414"
              fontSize="8.5"
              fontFamily="Plus Jakarta Sans, sans-serif"
              fontWeight="700"
              letterSpacing="1.6"
            >
              BYREDO
            </text>
            <text
              x="160"
              y="139"
              textAnchor="middle"
              fill="#141414"
              fontSize="8"
              fontFamily="Playfair Display, Georgia, serif"
              fontWeight="600"
              letterSpacing="0.8"
            >
              GYPSY WATER
            </text>
            <text
              x="160"
              y="158"
              textAnchor="middle"
              fill="#6B6863"
              fontSize="6"
              fontFamily="Plus Jakarta Sans, sans-serif"
              letterSpacing="0.8"
            >
              EAU DE PARFUM
            </text>
          </svg>
        </div>
      );

    case 'diptyque':
      return (
        <div className="w-full h-full bg-gradient-to-b from-[#EDEBE5] via-[#E4E1D9] to-[#D6D1C5] flex items-center justify-center p-4">
          <svg
            viewBox="0 0 320 240"
            className="w-full h-full max-w-[260px]"
            role="img"
            aria-label={`${brand} ${name} bottle`}
          >
            <rect x="44" y="198" width="232" height="22" rx="2" fill="#D5CFC2" />
            <rect x="44" y="198" width="232" height="4" fill="#E6E1D6" />
            <ellipse cx="160" cy="198" rx="48" ry="5" fill="#000000" opacity="0.12" />

            {/* Glossy Black Cap */}
            <rect x="142" y="28" width="36" height="28" rx="6" fill="#141414" />
            <rect x="147" y="30" width="7" height="24" rx="2" fill="#3D3D3D" opacity="0.7" />
            <rect x="151" y="56" width="18" height="8" fill="#141414" />

            {/* Thick Sculpted Oval Glass */}
            <rect
              x="108"
              y="64"
              width="104"
              height="132"
              rx="28"
              fill="#F7F6F1"
              stroke="#A39F95"
              strokeWidth="1.5"
            />
            <rect x="116" y="74" width="88" height="110" rx="22" fill="#E2E6DA" opacity="0.55" />

            {/* Iconic Diptyque Oval Medallion */}
            <ellipse
              cx="160"
              cy="128"
              rx="32"
              ry="42"
              fill="#FFFFFF"
              stroke="#141414"
              strokeWidth="1.8"
            />
            <ellipse
              cx="160"
              cy="128"
              rx="28"
              ry="38"
              fill="none"
              stroke="#141414"
              strokeWidth="0.6"
            />
            <text
              x="160"
              y="118"
              textAnchor="middle"
              fill="#141414"
              fontSize="7.5"
              fontFamily="Playfair Display, Georgia, serif"
              fontWeight="700"
              letterSpacing="1"
            >
              PHILOSYKOS
            </text>
            <text
              x="160"
              y="132"
              textAnchor="middle"
              fill="#4F4D49"
              fontSize="6"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              eau de parfum
            </text>
            <text
              x="160"
              y="150"
              textAnchor="middle"
              fill="#141414"
              fontSize="8"
              fontFamily="Playfair Display, Georgia, serif"
              fontWeight="600"
              letterSpacing="1.2"
            >
              diptyque
            </text>
          </svg>
        </div>
      );

    case 'jo-malone':
      return (
        <div className="w-full h-full bg-gradient-to-b from-[#F1EFEA] via-[#E8E5DD] to-[#DCD7CC] flex items-center justify-center p-4">
          <svg
            viewBox="0 0 320 240"
            className="w-full h-full max-w-[260px]"
            role="img"
            aria-label={`${brand} ${name} bottle`}
          >
            <rect x="44" y="198" width="232" height="22" rx="2" fill="#D5CFC2" />
            <rect x="44" y="198" width="232" height="4" fill="#E6E1D6" />
            <ellipse cx="160" cy="198" rx="44" ry="5" fill="#000000" opacity="0.12" />

            {/* Polished Silver Sphere Cap */}
            <circle cx="160" cy="36" r="16" fill="#D4D6D9" stroke="#8E9297" strokeWidth="1" />
            <circle cx="154" cy="30" r="5" fill="#FFFFFF" opacity="0.75" />
            <rect x="150" y="51" width="20" height="13" fill="#C4C7CA" />

            {/* Classic Rectangular Crystal Bottle */}
            <rect
              x="116"
              y="64"
              width="88"
              height="132"
              rx="4"
              fill="#FAF9F5"
              stroke="#A9A59B"
              strokeWidth="1.5"
            />
            <rect x="122" y="72" width="76" height="114" fill="#EFECE2" opacity="0.55" />
            <rect x="122" y="70" width="8" height="118" fill="#FFFFFF" opacity="0.65" />

            {/* Signature Cream & Black-Bordered Label */}
            <rect
              x="126"
              y="90"
              width="68"
              height="86"
              fill="#FBF8EF"
              stroke="#141414"
              strokeWidth="1.6"
            />
            <text
              x="160"
              y="108"
              textAnchor="middle"
              fill="#141414"
              fontSize="7"
              fontFamily="Plus Jakarta Sans, sans-serif"
              fontWeight="700"
              letterSpacing="1.2"
            >
              JO MALONE
            </text>
            <text
              x="160"
              y="117"
              textAnchor="middle"
              fill="#6B6863"
              fontSize="5"
              fontFamily="Plus Jakarta Sans, sans-serif"
              letterSpacing="1.4"
            >
              LONDON
            </text>
            <line x1="138" y1="124" x2="182" y2="124" stroke="#8A6A3B" strokeWidth="0.8" />
            <text
              x="160"
              y="138"
              textAnchor="middle"
              fill="#141414"
              fontSize="7.5"
              fontFamily="Playfair Display, Georgia, serif"
              fontWeight="600"
            >
              Wood Sage
            </text>
            <text
              x="160"
              y="148"
              textAnchor="middle"
              fill="#141414"
              fontSize="7.5"
              fontFamily="Playfair Display, Georgia, serif"
              fontWeight="600"
            >
              &amp; Sea Salt
            </text>
            <text
              x="160"
              y="165"
              textAnchor="middle"
              fill="#4F4D49"
              fontSize="5.5"
              fontFamily="Plus Jakarta Sans, sans-serif"
              letterSpacing="0.9"
            >
              COLOGNE
            </text>
          </svg>
        </div>
      );

    case 'parfums-de-marly':
      return (
        <div className="w-full h-full bg-gradient-to-b from-[#EAE7E0] via-[#DFDBD1] to-[#D2CDC0] flex items-center justify-center p-4">
          <svg
            viewBox="0 0 320 240"
            className="w-full h-full max-w-[260px]"
            role="img"
            aria-label={`${brand} ${name} bottle`}
          >
            <rect x="44" y="198" width="232" height="22" rx="2" fill="#D5CFC2" />
            <rect x="44" y="198" width="232" height="4" fill="#E6E1D6" />
            <ellipse cx="160" cy="198" rx="48" ry="5" fill="#000000" opacity="0.16" />

            {/* Weighted Pewter Cap */}
            <path d="M138 28 H182 L176 58 H144 Z" fill="#8C9199" />
            <rect x="148" y="58" width="24" height="8" fill="#686D75" />

            {/* Matte Royal Midnight Navy Flacon */}
            <path
              d="M114 78 C114 68 128 66 160 66 C192 66 206 68 206 78 V184 C206 192 198 196 188 196 H132 C122 196 114 192 114 184 Z"
              fill="#1A263D"
            />
            <path
              d="M122 76 C122 72 132 70 138 72 V188 H126 C122 188 122 184 122 180 Z"
              fill="#2B3D5E"
              opacity="0.6"
            />

            {/* Crest & Typography */}
            <circle
              cx="160"
              cy="112"
              r="18"
              fill="none"
              stroke="#C9A96E"
              strokeWidth="1.2"
            />
            <text
              x="160"
              y="115"
              textAnchor="middle"
              fill="#C9A96E"
              fontSize="8"
              fontFamily="Playfair Display, Georgia, serif"
              fontWeight="700"
              letterSpacing="1"
            >
              PDM
            </text>
            <text
              x="160"
              y="148"
              textAnchor="middle"
              fill="#F7F4EE"
              fontSize="10"
              fontFamily="Playfair Display, Georgia, serif"
              fontWeight="600"
              letterSpacing="2"
            >
              LAYTON
            </text>
            <text
              x="160"
              y="164"
              textAnchor="middle"
              fill="#C9A96E"
              fontSize="5.5"
              fontFamily="Plus Jakarta Sans, sans-serif"
              letterSpacing="1.2"
            >
              PARFUMS DE MARLY
            </text>
          </svg>
        </div>
      );

    case 'acqua-di-parma':
      return (
        <div className="w-full h-full bg-gradient-to-b from-[#F2EFE8] via-[#E9E4D9] to-[#DDD6C6] flex items-center justify-center p-4">
          <svg
            viewBox="0 0 320 240"
            className="w-full h-full max-w-[260px]"
            role="img"
            aria-label={`${brand} ${name} bottle`}
          >
            <rect x="44" y="198" width="232" height="22" rx="2" fill="#D5CFC2" />
            <rect x="44" y="198" width="232" height="4" fill="#E6E1D6" />
            <ellipse cx="160" cy="198" rx="46" ry="5" fill="#000000" opacity="0.12" />

            {/* Iconic Art Deco Bakelite Black Cap */}
            <path d="M138 30 C138 22 182 22 182 30 L176 58 H144 Z" fill="#141414" />
            <rect x="148" y="58" width="24" height="6" fill="#C9A96E" />

            {/* Golden Crystal Bottle */}
            <path
              d="M118 76 C118 66 132 64 160 64 C188 64 202 66 202 76 V186 C202 192 196 196 188 196 H132 C124 196 118 192 118 186 Z"
              fill="#F5E7B8"
              stroke="#B89B54"
              strokeWidth="1.5"
            />
            <rect x="124" y="76" width="10" height="110" rx="4" fill="#FFFFFF" opacity="0.5" />

            {/* Saffron Yellow Label */}
            <rect
              x="128"
              y="92"
              width="64"
              height="82"
              fill="#F0C746"
              stroke="#141414"
              strokeWidth="1"
            />
            <text
              x="160"
              y="112"
              textAnchor="middle"
              fill="#141414"
              fontSize="6.5"
              fontFamily="Plus Jakarta Sans, sans-serif"
              fontWeight="700"
              letterSpacing="1"
            >
              ACQUA DI PARMA
            </text>
            <line x1="138" y1="120" x2="182" y2="120" stroke="#141414" strokeWidth="0.7" />
            <text
              x="160"
              y="138"
              textAnchor="middle"
              fill="#141414"
              fontSize="10"
              fontFamily="Playfair Display, Georgia, serif"
              fontWeight="700"
              letterSpacing="1"
            >
              COLONIA
            </text>
            <text
              x="160"
              y="156"
              textAnchor="middle"
              fill="#141414"
              fontSize="5.5"
              fontFamily="Plus Jakarta Sans, sans-serif"
              letterSpacing="1"
            >
              EAU DE COLOGNE
            </text>
          </svg>
        </div>
      );
  }
}
