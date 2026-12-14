import type { WasteBinId } from '../data/educationData';

interface PixelBinProps {
  bin: WasteBinId;
  size?: number;
}

const BIN_COLORS: Record<
  WasteBinId,
  { body: string; lid: string; light: string; symbol: string }
> = {
  organic: {
    body: '#4E9467',
    lid: '#3A7D54',
    light: '#7AC48E',
    symbol: '#FEFCE8',
  },
  recyclable: {
    body: '#F3D158',
    lid: '#D9AE34',
    light: '#FAF0B5',
    symbol: '#1E3124',
  },
  b3: {
    body: '#D96B43',
    lid: '#B44B27',
    light: '#F29D7E',
    symbol: '#FFFBEB',
  },
  residual: {
    body: '#8B978E',
    lid: '#6B776E',
    light: '#B9C3BB',
    symbol: '#FAFDF8',
  },
};

function RenderPixels({
  rows,
  palette,
  size,
  className = '',
}: {
  rows: string[];
  palette: Record<string, string>;
  size: number;
  className?: string;
}) {
  const w = rows[0]?.length ?? 12;
  const h = rows.length;
  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      width={size}
      height={Math.round((size * h) / w)}
      shapeRendering="crispEdges"
      className={`pixelated shrink-0 ${className}`}
      aria-hidden="true"
    >
      {rows.map((row, y) =>
        row.split('').map((ch, x) => {
          const fill = palette[ch];
          if (!fill) return null;
          return <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={fill} />;
        })
      )}
    </svg>
  );
}

/**
 * Crisp pixel-art sorting bin SVG tailored to each Indonesian waste stream.
 */
export function PixelBinSvg({ bin, size = 44 }: PixelBinProps) {
  const c = BIN_COLORS[bin];
  const palette: Record<string, string> = {
    K: '#1E3124',
    B: c.body,
    L: c.lid,
    H: c.light,
    S: c.symbol,
  };

  const rows: string[] = [
    '....KKKKKK....',
    '...KLLLLLLK...',
    '.KKKKKKKKKKKK.',
    '.KLLLLLLLLLLK.',
    '.KKKKKKKKKKKK.',
    '..KHBKKKKBHK..',
    '..KHBBBBBBBK..',
    '..KHBSSSSBBK..',
    '..KHBSSKSBBK..',
    '..KHBSSSSBBK..',
    '..KHBBBBBBBK..',
    '..KHBBBBBBBK..',
    '..KBBBBBBBBK..',
    '...KKKKKKKK...',
  ];

  return <RenderPixels rows={rows} palette={palette} size={size} />;
}

export type EcoMotifType = 'tree' | 'river' | 'sunflower' | 'sprout';

const MOTIF_PALETTE: Record<string, string> = {
  K: '#1E3124',
  G: '#3A7D54',
  L: '#7AC48E',
  M: '#59A372',
  Y: '#F4D35E',
  D: '#D4A437',
  B: '#8C6235',
  C: '#78C2D4',
  W: '#D8F1F8',
};

const MOTIF_ROWS: Record<EcoMotifType, string[]> = {
  tree: [
    '....KKKKKK....',
    '..KKLLLLLLKK..',
    '.KLLMMMMMMLLK.',
    '.KLMGGGGGGMLK.',
    '.KMMGGGGGGMMK.',
    '..KKGGGGGGKK..',
    '....KKBBKK....',
    '.....KBBK.....',
    '.....KBBK.....',
    '...KKKBBKKK...',
    '..KGGGGGGGGK..',
    '..KKKKKKKKKK..',
  ],
  river: [
    '....KK..KK....',
    '...KLLKKLLK...',
    '....KKKKKK....',
    '..KKKKKKKKKK..',
    '.KCCCCCCCCCCK.',
    '.KCWWCCCWWCCK.',
    '.KCCCCCCCCCCK.',
    '.KCCCWWCCCWWK.',
    '.KCCCCCCCCCCK.',
    '..KKKKKKKKKK..',
  ],
  sunflower: [
    '....KKYYKK....',
    '..KKYYYYYYKK..',
    '.KYYYKBBKYYYK.',
    '.KYYKBBBBKYYK.',
    '.KYYYKBBKYYYK.',
    '..KKYYYYYYKK..',
    '....KKGGKK....',
    '..KK.KGGK.KK..',
    '.KLLKKGGKKLLK.',
    '..KKKKGGKKKK..',
    '.....KGGK.....',
    '.....KKKK.....',
  ],
  sprout: [
    '..KKK....KKK..',
    '.KLLLK..KGGGK.',
    '.KLMLLKKGGMGK.',
    '..KKLLKKGGKK..',
    '.....KGGK.....',
    '.....KGGK.....',
    '...KKKGGKKK...',
    '..KBBBBBBBBK..',
    '..KKKKKKKKKK..',
  ],
};

export function PixelEcoMotif({ type, size = 40 }: { type: EcoMotifType; size?: number }) {
  return <RenderPixels rows={MOTIF_ROWS[type]} palette={MOTIF_PALETTE} size={size} />;
}

/**
 * Pixel-art icons for every everyday item in the "Which Bin?" Sorting Sandbox.
 */
const ITEM_PALETTE: Record<string, string> = {
  K: '#1E3124',
  Y: '#F4D35E',
  V: '#FFF4B8',
  D: '#C99B2C',
  B: '#7A5233',
  C: '#BCE6F2',
  S: '#78C2D4',
  G: '#4E9467',
  R: '#D96B43',
  W: '#FFFFFF',
  T: '#CBD5E1',
  N: '#94A3B8',
  O: '#D4A56A',
  M: '#9E7340',
};

const SANDBOX_ITEM_PIXELS: Record<string, string[]> = {
  'banana-peel': [
    '.....KKK......',
    '....KBBBK.....',
    '...KKYYYK.....',
    '..KVVYYYYK....',
    '.KVVYYKYYYK...',
    '.KYYYK.KYYYK..',
    'KDDDK...KDDDK.',
    '.KKK.....KKK..',
  ],
  'pet-bottle': [
    '....KKKK......',
    '....KGGK......',
    '...KKKKKK.....',
    '..KCCWWCCK....',
    '..KCCCCCCK....',
    '..KSSWWSSK....',
    '..KSSSSSSK....',
    '..KCCCCCCK....',
    '..KKKKKKKK....',
  ],
  'used-battery': [
    '....KKKK......',
    '..KKKKKKKK....',
    '..KRRRRRRK....',
    '..KRRWWRRK....',
    '..KRRRRRRK....',
    '..KYYYYYYK....',
    '..KDDDDDDK....',
    '..KKKKKKKK....',
  ],
  'coffee-sachet': [
    '.KKKKKKKKKK...',
    '.KTTTTTTTTK...',
    '.KTBBBBBTTK...',
    '.KTBYYYBTTK...',
    '.KTBBBBBTTK...',
    '.KTTTTTTTTK...',
    '.KNNNNNNNNK...',
    '.KKKKKKKKKK...',
  ],
  'cardboard-box': [
    '..KKKKKKKKKK..',
    '.KOOOKMMKOOOK.',
    '.KKKKKKKKKKKK.',
    '.KOOOOOOOOOOK.',
    '.KOOOMMMOOOOK.',
    '.KOOOOOOOOOOK.',
    '.KMMMMMMMMMMK.',
    '.KKKKKKKKKKKK.',
  ],
  'greasy-tissue': [
    '...KKKKKK.....',
    '..KWWWWWWKK...',
    '.KWWYYYYWWWK..',
    '.KWWYYYYWWWK..',
    '.KWWWWWWTTWK..',
    '..KWWTTTTWK...',
    '...KKKKKKK....',
  ],
  'broken-cfl': [
    '...KKKKKK.....',
    '..KWWTTWWK....',
    '..KWWTTWWK....',
    '..KWWTTWWK....',
    '...KKKKKK.....',
    '...KTTTTK.....',
    '....KNNK......',
    '....KKKK......',
  ],
  'coffee-grounds': [
    '....KKKK......',
    '..KKBBBBKK....',
    '.KBBMMMMBBK...',
    'KBBBBMMBBBBK..',
    'KMMMMMMMMMMK..',
    '.KKKKKKKKKK...',
  ],
};

export function PixelSandboxItemSvg({ itemId, size = 56 }: { itemId: string; size?: number }) {
  const rows = SANDBOX_ITEM_PIXELS[itemId] ?? SANDBOX_ITEM_PIXELS['banana-peel'];
  return <RenderPixels rows={rows} palette={ITEM_PALETTE} size={size} />;
}

/**
 * Interactive Pixel Garden Plant that grows from seed -> sprout -> budding -> full sunflower!
 */
export function PixelGrowingPlant({ stage }: { stage: number }) {
  const palette: Record<string, string> = {
    K: '#1E3124',
    P: '#C47B4B',
    Q: '#9C5931',
    B: '#6B492D',
    G: '#3A7D54',
    L: '#7AC48E',
    Y: '#F4D35E',
    V: '#FFF4B8',
  };

  const stages: string[][] = [
    // Stage 0: Pot with planted seed
    [
      '..............',
      '..............',
      '..............',
      '..............',
      '..............',
      '.....KKKK.....',
      '....KBBBBK....',
      '..KKKKKKKKKK..',
      '..KPPPPPPPPK..',
      '...KQQQQQQK...',
      '...KPPPPPPK...',
      '....KKKKKK....',
    ],
    // Stage 1: Tiny green sprout
    [
      '..............',
      '..............',
      '..............',
      '....KK..KK....',
      '...KLLKKGGK...',
      '.....KGGK.....',
      '....KBBBBK....',
      '..KKKKKKKKKK..',
      '..KPPPPPPPPK..',
      '...KQQQQQQK...',
      '...KPPPPPPK...',
      '....KKKKKK....',
    ],
    // Stage 2: Tall leafy stem
    [
      '..............',
      '....KK..KK....',
      '...KLLKKGGK...',
      '.....KGGK.....',
      '..KK.KGGK.KK..',
      '.KLLKKGGKKLLK.',
      '....KBBBBK....',
      '..KKKKKKKKKK..',
      '..KPPPPPPPPK..',
      '...KQQQQQQK...',
      '...KPPPPPPK...',
      '....KKKKKK....',
    ],
    // Stage 3: Sunny bud forming
    [
      '.....KKKK.....',
      '....KVVYYK....',
      '....KYYYYK....',
      '.....KGGK.....',
      '..KK.KGGK.KK..',
      '.KLLKKGGKKLLK.',
      '....KBBBBK....',
      '..KKKKKKKKKK..',
      '..KPPPPPPPPK..',
      '...KQQQQQQK...',
      '...KPPPPPPK...',
      '....KKKKKK....',
    ],
    // Stage 4: Full blooming pixel sunflower!
    [
      '....KKYYKK....',
      '..KKVVYYVVKK..',
      '..KYYKBBKYYK..',
      '..KKYYYYYYKK..',
      '..KK.KGGK.KK..',
      '.KLLKKGGKKLLK.',
      '....KBBBBK....',
      '..KKKKKKKKKK..',
      '..KPPPPPPPPK..',
      '...KQQQQQQK...',
      '...KPPPPPPK...',
      '....KKKKKK....',
    ],
  ];

  const clamped = Math.max(0, Math.min(4, stage));
  return <RenderPixels rows={stages[clamped]} palette={palette} size={86} />;
}

/**
 * Pixel cloud & sun decorative scenery for the rich environmental sky framing.
 */
export function PixelCloud({ size = 72, className = '' }: { size?: number; className?: string }) {
  const rows = [
    '....KKKKKK......',
    '..KKWWWWWWKK....',
    '.KWWWWWWWWWWKK..',
    'KWWWWWWWWWWWWWKK',
    'KWWWWWEEEEWWWWWK',
    '.KKKKKKKKKKKKKK.',
  ];
  return (
    <RenderPixels
      rows={rows}
      palette={{ K: '#C5DEC0', W: '#FFFFFF', E: '#EFF8EA' }}
      size={size}
      className={`pointer-events-none select-none ${className}`}
    />
  );
}

export function PixelSun({ size = 56, className = '' }: { size?: number; className?: string }) {
  const rows = [
    '.....YY.....',
    '.Y...YY...Y.',
    '..Y.VVVV.Y..',
    '...VVVVVV...',
    'YY.VVYYVV.YY',
    'YY.VYYYYV.YY',
    '...VVYYVV...',
    '..Y.YYYY.Y..',
    '.Y...YY...Y.',
    '.....YY.....',
  ];
  return (
    <RenderPixels
      rows={rows}
      palette={{ Y: '#F4D35E', V: '#FFF6BE' }}
      size={size}
      className={`pointer-events-none select-none ${className}`}
    />
  );
}

/**
 * Crisp pixel-stepped grass & wildflower border strip for lush section transitions.
 */
export function PixelGrassStrip() {
  return (
    <div
      aria-hidden="true"
      className="w-full h-5 overflow-hidden bg-[#D5EBC9] border-y-2 border-[#1E3124] flex items-end justify-between px-2"
      style={{
        backgroundImage:
          'repeating-linear-gradient(90deg, #8CD09E 0px, #8CD09E 12px, #B8E0B4 12px, #B8E0B4 24px, #F4D35E 24px, #F4D35E 30px, #7AC48E 30px, #7AC48E 48px)',
      }}
    />
  );
}

/**
 * Rolling layered sage-and-butter botanical meadow divider between sections.
 */
export function BotanicalHillDivider({
  topBg = '#EEF7E9',
  bottomBg = '#E2F1DB',
}: {
  topBg?: string;
  bottomBg?: string;
}) {
  return (
    <div style={{ backgroundColor: topBg }} className="w-full overflow-hidden leading-none" aria-hidden="true">
      <svg viewBox="0 0 1440 72" preserveAspectRatio="none" className="w-full h-10 sm:h-14 block">
        <path
          d="M0,44 C220,10 420,66 720,34 C1020,2 1240,56 1440,26 L1440,72 L0,72 Z"
          fill="#F9EDB5"
          opacity="0.85"
        />
        <path
          d="M0,54 C260,24 540,72 880,38 C1140,14 1320,54 1440,40 L1440,72 L0,72 Z"
          fill={bottomBg}
        />
      </svg>
    </div>
  );
}

/**
 * Subtle decorative botanical foliage cluster for environmental framing.
 */
export function LeafSprigAccent({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 48"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <path d="M8 38 Q56 26 110 14" fill="none" stroke="#3A7D54" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M26 33 C22 20, 34 12, 42 22 C38 30, 32 33, 26 33 Z" fill="#7AC48E" />
      <path d="M54 27 C52 13, 66 8, 72 19 C67 26, 60 28, 54 27 Z" fill="#4E9467" />
      <path d="M82 21 C82 9, 96 6, 100 16 C95 22, 88 23, 82 21 Z" fill="#F4D35E" />
      <circle cx="45" cy="36" r="4" fill="#F4D35E" />
      <circle cx="76" cy="30" r="3" fill="#7AC48E" />
    </svg>
  );
}
