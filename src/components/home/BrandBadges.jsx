"use client";

const HANDWRITING_FONT = "var(--font-caveat), 'Brush Script MT', cursive";

function OrganicProductBadge() {
  return (
    <svg
      viewBox="0 0 180 120"
      className="w-full max-w-[165px] h-auto"
      fill="none"
      role="img"
      aria-label="Organic product"
    >
      {/* Top 3-leaf fan */}
      <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        {/* Center leaf */}
        <path d="M90 28 C85 18 86 9 90 4 C94 9 95 18 90 28 Z" />
        <path d="M90 28 L90 7" strokeWidth="1.2" />
        {/* Left leaf */}
        <g transform="rotate(-34 90 30)">
          <path d="M84 26 C80 17 81 9 84 5 C87 9 88 17 84 26 Z" />
          <path d="M84 26 L84 8" strokeWidth="1.1" />
        </g>
        {/* Right leaf */}
        <g transform="rotate(34 90 30)">
          <path d="M96 26 C92 17 93 9 96 5 C99 9 100 17 96 26 Z" />
          <path d="M96 26 L96 8" strokeWidth="1.1" />
        </g>
      </g>

      {/* Hand-lettered Organic product */}
      <text
        x="90"
        y="59"
        textAnchor="middle"
        fill="currentColor"
        fontSize="28"
        fontWeight="700"
        transform="rotate(-2 90 59)"
        style={{ fontFamily: HANDWRITING_FONT }}
      >
        Organic
      </text>
      <text
        x="90"
        y="83"
        textAnchor="middle"
        fill="currentColor"
        fontSize="28"
        fontWeight="700"
        transform="rotate(-1 90 83)"
        style={{ fontFamily: HANDWRITING_FONT }}
      >
        product
      </text>

      {/* Bottom 3-leaf fan */}
      <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" transform="rotate(180 90 60)">
        <path d="M90 28 C85 18 86 9 90 4 C94 9 95 18 90 28 Z" />
        <path d="M90 28 L90 7" strokeWidth="1.2" />
        <g transform="rotate(-34 90 30)">
          <path d="M84 26 C80 17 81 9 84 5 C87 9 88 17 84 26 Z" />
          <path d="M84 26 L84 8" strokeWidth="1.1" />
        </g>
        <g transform="rotate(34 90 30)">
          <path d="M96 26 C92 17 93 9 96 5 C99 9 100 17 96 26 Z" />
          <path d="M96 26 L96 8" strokeWidth="1.1" />
        </g>
      </g>
    </svg>
  );
}

function EcoWreathBadge() {
  return (
    <svg
      viewBox="0 0 170 120"
      className="w-full max-w-[155px] h-auto"
      fill="none"
      role="img"
      aria-label="ECO"
    >
      {/* Left/Top sweeping botanical vine */}
      <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M68 96 C38 88, 32 42, 60 22 C76 11, 100 13, 114 27" />
        {/* Leaves along left/top vine */}
        <path d="M52 87 C42 84, 38 75, 44 71 C50 75, 53 82, 52 87 Z" />
        <path d="M43 72 C33 68, 30 58, 37 55 C43 59, 45 66, 43 72 Z" />
        <path d="M41 54 C33 48, 34 38, 41 37 C46 42, 46 49, 41 54 Z" />
        <path d="M49 36 C44 27, 48 19, 55 20 C58 26, 55 32, 49 36 Z" />
        <path d="M64 21 C63 12, 70 8, 75 12 C75 18, 70 21, 64 21 Z" />
        <path d="M82 15 C84 7, 93 6, 96 12 C93 17, 87 18, 82 15 Z" />
        <path d="M100 19 C105 13, 114 15, 114 22 C109 24, 104 23, 100 19 Z" />
        {/* Inner tiny accent leaves */}
        <path d="M56 76 C62 72, 66 76, 63 81 C59 81, 56 79, 56 76 Z" />
        <path d="M49 48 C55 45, 59 50, 55 54 C51 54, 49 51, 49 48 Z" />
        <path d="M74 22 C79 22, 81 28, 76 30 C73 28, 72 25, 74 22 Z" />
      </g>

      {/* Right/Bottom sweeping botanical vine */}
      <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M119 42 C134 65, 125 96, 92 104 C81 106, 71 104, 62 99" />
        {/* Leaves along right/bottom vine */}
        <path d="M123 48 C131 44, 136 51, 131 56 C126 56, 123 52, 123 48 Z" />
        <path d="M127 66 C136 66, 138 75, 131 78 C126 75, 125 70, 127 66 Z" />
        <path d="M121 84 C129 88, 127 97, 119 96 C116 92, 117 87, 121 84 Z" />
        <path d="M106 98 C110 106, 104 113, 97 109 C96 104, 101 99, 106 98 Z" />
        <path d="M87 104 C87 112, 78 114, 74 108 C77 103, 82 102, 87 104 Z" />
        {/* Inner tiny accent leaves */}
        <path d="M116 58 C110 56, 108 62, 112 65 C116 64, 117 61, 116 58 Z" />
        <path d="M112 81 C106 79, 103 85, 108 88 C111 87, 113 84, 112 81 Z" />
      </g>

      {/* Center ECO text */}
      <text
        x="85"
        y="68"
        textAnchor="middle"
        fill="currentColor"
        fontSize="24"
        fontWeight="700"
        letterSpacing="2"
        style={{ fontFamily: HANDWRITING_FONT }}
      >
        ECO
      </text>
    </svg>
  );
}

function Bio100Badge() {
  return (
    <svg
      viewBox="0 0 185 120"
      className="w-full max-w-[168px] h-auto"
      fill="none"
      role="img"
      aria-label="100% Bio"
    >
      <text
        x="68"
        y="48"
        textAnchor="middle"
        fill="currentColor"
        fontSize="30"
        fontWeight="700"
        transform="rotate(-9 68 48)"
        style={{ fontFamily: HANDWRITING_FONT }}
      >
        100%
      </text>
      <text
        x="60"
        y="86"
        textAnchor="middle"
        fill="currentColor"
        fontSize="42"
        fontWeight="700"
        style={{ fontFamily: HANDWRITING_FONT }}
      >
        Bio
      </text>

      {/* Hand-drawn single swirling leaf */}
      <g stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M108 83 C102 64, 115 44, 138 35 C141 57, 131 79, 108 83 Z" />
        <path d="M97 91 C106 87, 118 70, 137 36" strokeWidth="2" />
        <path d="M119 67 L115 56" strokeWidth="1.5" />
        <path d="M126 57 L133 56" strokeWidth="1.5" />
      </g>
    </svg>
  );
}

function NaturalProductBadge() {
  return (
    <svg
      viewBox="0 0 185 120"
      className="w-full max-w-[168px] h-auto"
      fill="none"
      role="img"
      aria-label="natural product"
    >
      <text
        x="92"
        y="43"
        textAnchor="middle"
        fill="currentColor"
        fontSize="32"
        fontWeight="700"
        style={{ fontFamily: HANDWRITING_FONT }}
      >
        natural
      </text>

      {/* Horizontal leafy twig */}
      <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M48 61 Q92 58 136 57" />
        {/* Upper leaves */}
        <path d="M68 60 C72 54, 78 52, 82 54 C78 58, 72 60, 68 60 Z" />
        <path d="M88 59 C92 53, 98 51, 102 53 C98 57, 92 59, 88 59 Z" />
        <path d="M108 58 C112 52, 118 50, 122 52 C118 56, 112 58, 108 58 Z" />
        {/* Lower leaves */}
        <path d="M64 60 C69 65, 75 67, 79 65 C75 62, 69 60, 64 60 Z" />
        <path d="M84 59 C89 64, 95 66, 99 64 C95 61, 89 59, 84 59 Z" />
        <path d="M104 58 C109 63, 115 65, 119 63 C115 60, 109 58, 104 58 Z" />
        {/* Tip leaf */}
        <path d="M126 57 C131 54, 136 54, 139 56 C136 59, 131 59, 126 57 Z" />
      </g>

      <text
        x="92"
        y="92"
        textAnchor="middle"
        fill="currentColor"
        fontSize="32"
        fontWeight="700"
        style={{ fontFamily: HANDWRITING_FONT }}
      >
        product
      </text>
    </svg>
  );
}

function VeganBadge() {
  return (
    <svg
      viewBox="0 0 190 120"
      className="w-full max-w-[172px] h-auto"
      fill="none"
      role="img"
      aria-label="Vegan"
    >
      {/* Veined leaf above Vegan */}
      <g
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        transform="rotate(-18 124 34)"
      >
        <path d="M102 38 C112 22, 132 20, 147 32 C134 45, 114 47, 102 38 Z" />
        <path d="M102 38 Q125 34 147 32" strokeWidth="1.4" />
        <path d="M114 36 L119 29" strokeWidth="1.2" />
        <path d="M124 35 L129 27" strokeWidth="1.2" />
        <path d="M134 33 L138 28" strokeWidth="1.2" />
        <path d="M114 36 L120 42" strokeWidth="1.2" />
        <path d="M124 35 L130 41" strokeWidth="1.2" />
        <path d="M134 33 L139 38" strokeWidth="1.2" />
      </g>

      {/* Brush-script Vegan */}
      <text
        x="92"
        y="87"
        textAnchor="middle"
        fill="currentColor"
        fontSize="54"
        fontWeight="700"
        style={{ fontFamily: HANDWRITING_FONT }}
      >
        Vegan
      </text>
    </svg>
  );
}

function MadeByLoveBadge() {
  return (
    <svg
      viewBox="0 0 185 120"
      className="w-full max-w-[168px] h-auto"
      fill="none"
      role="img"
      aria-label="Made by love"
    >
      {/* Hand-drawn organic rounded rectangular stamp frame */}
      <path
        d="M26 23 Q92 18 159 22 Q164 60 160 97 Q92 103 25 99 Q21 61 26 23 Z"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <text
        x="92"
        y="55"
        textAnchor="middle"
        fill="currentColor"
        fontSize="31"
        fontWeight="700"
        style={{ fontFamily: HANDWRITING_FONT }}
      >
        Made
      </text>

      <text
        x="84"
        y="84"
        textAnchor="middle"
        fill="currentColor"
        fontSize="26"
        fontWeight="600"
        style={{ fontFamily: HANDWRITING_FONT }}
      >
        by love
      </text>

      {/* Hand-drawn heart */}
      <path
        d="M133 74 C133 70, 128 69, 126 72 C124 69, 119 70, 119 74 C119 78, 126 83, 126 83 C126 83, 133 78, 133 74 Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const BADGE_ITEMS = [
  { id: "organic", Component: OrganicProductBadge },
  { id: "eco", Component: EcoWreathBadge },
  { id: "bio", Component: Bio100Badge },
  { id: "natural", Component: NaturalProductBadge },
  { id: "vegan", Component: VeganBadge },
  { id: "love", Component: MadeByLoveBadge },
];

export function BrandBadgesGrid({ isPremium = false }) {
  return (
    <div
      className={`grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 sm:gap-8 items-center justify-items-center ${
        isPremium ? "text-amber-400" : "text-[#575349]"
      }`}
    >
      {BADGE_ITEMS.map(({ id, Component }) => (
        <div
          key={id}
          className="w-full flex items-center justify-center transition-transform duration-300 hover:-translate-y-1 hover:opacity-85 select-none"
        >
          <Component />
        </div>
      ))}
    </div>
  );
}

export default function BrandBadges({ isPremium }) {
  return (
    <section
      className={`py-8 sm:py-6 border-y transition-colors duration-500 relative overflow-hidden ${
        isPremium
          ? "bg-zinc-950 border-zinc-800/80 text-amber-400"
          : "bg-white border-[#E2E1C8] text-[#575349]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14" data-aos="fade-up">
        <BrandBadgesGrid isPremium={isPremium} />
      </div>
    </section>
  );
}
