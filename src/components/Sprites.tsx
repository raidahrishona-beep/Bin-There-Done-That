import type { PropType } from '../data/storyData';

export type SpriteMood = 'idle' | 'walking' | 'happy' | 'worried' | 'thinking';

interface PixelGridProps {
  rows: string[];
  palette: Record<string, string>;
  className?: string;
  size?: number;
  label?: string;
}

/**
 * Renders crisp, integer-aligned SVG pixel art from an ASCII pixel map.
 */
function PixelGrid({ rows, palette, className = '', size, label }: PixelGridProps) {
  const height = rows.length;
  const width = rows[0]?.length ?? 16;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={size}
      height={size ? Math.round((size * height) / width) : undefined}
      shapeRendering="crispEdges"
      className={`pixelated ${className}`}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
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

const RAKA_PALETTE: Record<string, string> = {
  K: '#1E3124', // dark outline
  Y: '#F4D35E', // butter yellow cap & scarf
  V: '#FFF4B8', // 32-bit yellow highlight
  D: '#D4A437', // yellow shadow
  G: '#4E9467', // sage tunic midtone
  E: '#376E4B', // 32-bit tunic shadow
  L: '#88D19A', // 32-bit light leaf highlight
  S: '#F4CBA3', // skin
  U: '#FCE0C3', // 32-bit skin highlight
  C: '#E59B82', // blush cheek
  H: '#3A2A22', // dark hair
  I: '#5C4438', // 32-bit hair highlight
  B: '#C7964E', // woven backpack
  R: '#8A5E28', // backpack shadow/strap
  P: '#47362A', // boots
  Q: '#6B5241', // boot highlight
  W: '#FFFFFF', // eye sparkle / smile
  A: '#7DD3FC', // sweat drop
  Z: 'rgba(30,49,36,0.24)', // pixel shadow
};

const RAKA_IDLE: string[] = [
  '.......KK.......',
  '......KLLK......',
  '....KKVVYYKK....',
  '...KVVYYYYYDK...',
  '..KDDDDDDDDDDKK.',
  '...KHIIHHHHHK...',
  '...KHUUSSSSHK...',
  '...KSSKSSKSSK...',
  '...KCSWSSWSCK...',
  '....KSSSSSSK....',
  '..KKKVVYYYYK....',
  '.KBBKGLGGGEKK...',
  '.KBRKGLGLGEKSK..',
  '.KBBKGGGGEEKK...',
  '..KKKGGGGEEK....',
  '....KQPKKQPK....',
  '....KPPKKPPK....',
  '...ZZZZZZZZZZ...',
];

const RAKA_HAPPY: string[] = [
  '.......KK.......',
  '......KLLK......',
  '....KKVVYYKK....',
  '...KVVYYYYYDK...',
  '..KDDDDDDDDDDKK.',
  '...KHIIHHHHHK...',
  '...KHUUSSSSHK...',
  '..KKSKSSSKSSKK..',
  '.KSKCSSWWSSCKSK.',
  '..K.KSSSSSSK.K..',
  '..KKKVVYYYYKK...',
  '.KBBKGLGGGEK....',
  '.KBRKGLGLGEK....',
  '.KBBKGGGGEEK....',
  '..KKKGGGGEEK....',
  '....KQPKKQPK....',
  '...KPPK..KPPK...',
  '...ZZZZZZZZZZ...',
];

const RAKA_WORRIED: string[] = [
  '.......KK.......',
  '......KLLK......',
  '....KKVVYYKK....',
  '...KVVYYYYYDK...',
  '..KDDDDDDDDDDKK.',
  '...KHIIHHHHHKK..',
  '...KHUUSSSSHKAK.',
  '...KSSKSSKSSKAK.',
  '...KCSSKKSSCKK..',
  '....KSSSSSSK....',
  '..KKKVVYYYYK....',
  '.KBBKGLGGGEKK...',
  '.KBRKGLGLGEKSK..',
  '.KBBKGGGGEEKK...',
  '..KKKGGGGEEK....',
  '....KQPKKQPK....',
  '....KPPKKPPK....',
  '...ZZZZZZZZZZ...',
];

const RAKA_WALK: string[] = [
  '.......KK.......',
  '......KLLK......',
  '....KKVVYYKK....',
  '...KVVYYYYYDK...',
  '..KDDDDDDDDDDKK.',
  '...KHIIHHHHHK...',
  '...KHUUSSSSHK...',
  '...KSSKSSKSSK...',
  '...KCSWSSWSCK...',
  '....KSSSSSSK....',
  '..KKKVVYYYYK....',
  '.KBBKGLGGGEKK...',
  '.KBRKGLGLGEKSK..',
  '.KBBKGGGGEEKK...',
  '..KKKGGGGEEK....',
  '...KQPK..KQPK...',
  '..KPPK....KPPK..',
  '...ZZZZZZZZZZ...',
];

interface RakaSpriteProps {
  mood: SpriteMood;
  facing: 'left' | 'right';
  size?: number;
}

/**
 * 32-bit Pixel Mini Sprite: Raka the Eco Explorer
 */
export function RakaSprite({ mood, facing, size = 76 }: RakaSpriteProps) {
  const animClass =
    mood === 'walking'
      ? 'animate-sprite-walk'
      : mood === 'happy'
        ? 'animate-sprite-happy'
        : mood === 'worried'
          ? 'animate-sprite-worried'
          : 'animate-sprite-idle';

  const frame =
    mood === 'walking'
      ? RAKA_WALK
      : mood === 'happy'
        ? RAKA_HAPPY
        : mood === 'worried'
          ? RAKA_WORRIED
          : RAKA_IDLE;

  return (
    <div
      className={`relative select-none ${animClass}`}
      style={{
        width: size,
        transform: facing === 'left' ? 'scaleX(-1)' : undefined,
      }}
      aria-hidden="true"
    >
      <PixelGrid rows={frame} palette={RAKA_PALETTE} size={size} className="w-full h-auto" />
    </div>
  );
}

const KIKO_PALETTE: Record<string, string> = {
  K: '#1E3124',
  G: '#4E9467',
  L: '#88D19A',
  Y: '#F9EB9B',
  V: '#FFF9D2',
  D: '#E2C457',
  C: '#E59B82',
  W: '#FFFFFF',
};

const KIKO_IDLE: string[] = [
  '..KK....KK..',
  '.KGLK..KLLK.',
  '..KGGKKGLK..',
  '...KKKKKK...',
  '..KVVYYYYK..',
  '.KVVYYYYYYK.',
  '.KYKYYYYKYK.',
  '.KCYKWWKYCK.',
  '.KYYYYYYDDK.',
  '..KDDDDDDK..',
  '...KKKKKK...',
];

const KIKO_WORRIED: string[] = [
  '..KK....KK..',
  '.KGLK..KLLK.',
  '..KGGKKGLK..',
  '...KKKKKK...',
  '..KVVYYYYK..',
  '.KVVYYYYYYK.',
  '.KYKYYYYKYK.',
  '.KCYYKKYYCK.',
  '.KYYYYYYDDK.',
  '..KDDDDDDK..',
  '...KKKKKK...',
];

/**
 * 32-bit Pixel Floating Companion Sprite: Kiko the Sprout
 */
export function KikoSprite({ mood, size = 40 }: { mood: SpriteMood; size?: number }) {
  return (
    <div className="select-none animate-companion-float" style={{ width: size }} aria-hidden="true">
      <PixelGrid
        rows={mood === 'worried' ? KIKO_WORRIED : KIKO_IDLE}
        palette={KIKO_PALETTE}
        size={size}
        className="w-full h-auto"
      />
    </div>
  );
}

const PROP_PALETTE: Record<string, string> = {
  K: '#1E3124',
  W: '#FFFFFF',
  Y: '#F4D35E',
  D: '#D4A437',
  G: '#4E9467',
  L: '#84C995',
  B: '#C79658',
  M: '#8C6235',
  C: '#BCE6F2',
  S: '#78C2D4',
  R: '#D96B43',
  O: '#F29E4C',
  N: '#98A49B',
  T: '#E2E8F0',
};

const PROP_ART: Record<PropType, string[]> = {
  woven_bag: [
    '....KKKKKK....',
    '...KMMMMMMK...',
    '...KM....MK...',
    '.KKKKKKKKKKKK.',
    '.KBBBBBBBBBBK.',
    '.KBMYBMYBMYBK.',
    '.KBBBBBBBBBBK.',
    '.KBMYBMYBMYBK.',
    '.KBBBBBBBBBBK.',
    '..KKKKKKKKKK..',
  ],
  fruit_crate: [
    '...KKK..KKK...',
    '..KYYYK.KLLK..',
    '..KYYKOOKLLK..',
    '.KKKKKKKKKKKK.',
    '.KBBBBBBBBBBK.',
    '.KMMMMMMMMMMK.',
    '.KBBBBBBBBBBK.',
    '.KMMMMMMMMMMK.',
    '.KKKKKKKKKKKK.',
  ],
  plastic_pile: [
    '..KKK....KKK..',
    '..KWTKKKKTWK..',
    '..KWWWWWWWWK..',
    '.KWWWTWWWTWWK.',
    '.KWWWWTTWWWWK.',
    '.KWWWWWWWWWWK.',
    '.KTTTTTTTTTTK.',
    '..KKKKKKKKKK..',
  ],
  refill_jug: [
    '....KKKKKK....',
    '....KGGGGK....',
    '..KKKKKKKKKK..',
    '..KCCCCCCCCK..',
    '..KCCWWWWCCK..',
    '..KSSSSSSSSK..',
    '..KSSSSSSSSK..',
    '..KSSSSSSSSK..',
    '..KKKKKKKKKK..',
  ],
  sorting_bins: [
    'KKKKKKKKKKKKKK',
    'KGGGKYYYYKNNNK',
    'KGLGKYYYYKNTNK',
    'KGGGKYYYYKNNNK',
    'KGGGKYYYYKNNNK',
    'KGGGKYYYYKNNNK',
    'KKKKKKKKKKKKKK',
  ],
  canteen_table: [
    '..KKK....KKK..',
    '..KCK...KWWWK.',
    '..KCK..KWWWWWK',
    'KKKKKKKKKKKKKK',
    'KBBBBBBBBBBBBK',
    'KKMMMMMMMMMMKK',
    '.KK........KK.',
    '.KK........KK.',
  ],
  river_barrier: [
    '..............',
    '.KKK.KKKK.KKK.',
    'KYYYKYYYYKYYYK',
    'KDDDKDDDDKDDDK',
    '.KKKKKKKKKKKK.',
    'SSSSSSSSSSSSSS',
    'CCSSCCSSCCSSCC',
    'SSSSSSSSSSSSSS',
  ],
  floating_bottles: [
    '..............',
    '....KKKKKKKK..',
    '..KKCCCCCCCCK.',
    '.KGGKCCWWWWCK.',
    '..KKCCCCCCCCK.',
    '....KKKKKKKK..',
    'SSCCSSCCSSCCSS',
    'SSSSSSSSSSSSSS',
  ],
  litter_bank: [
    '......KKKKKK..',
    '.....KYYYYYYK.',
    '.KKKKKYYDDYYK.',
    'KCCCCKYYYYYYK.',
    'KCCWWKKDDDDK..',
    '.KKKKKTTTTKK..',
    '....KKKKKKKK..',
  ],
  kitchen_compost: [
    '...KKK..KKK...',
    '..KYYYK.KLLK..',
    '.KKKKKKKKKKKK.',
    '.KGGGGGGGGGGK.',
    '..KGGLLLLGGK..',
    '...KGGGGGGK...',
    '....KKKKKK....',
  ],
  oil_bottle: [
    '....KKKKKK....',
    '....KWWWWK....',
    '...KKKKKKKK...',
    '..KYYYYYYYYK..',
    '..KYYWWYYYYK..',
    '..KYYYYYYYYK..',
    '..KDDDDDDDDK..',
    '...KKKKKKKK...',
  ],
  battery_jar: [
    '..KKK....KKK..',
    '.KKKKK..KKKKK.',
    '.KRRRK..KYYYK.',
    '.KRWRK..KYKYK.',
    '.KRRRK..KYYYK.',
    '.KRRRK..KDDDK.',
    '.KRRRK..KDDDK.',
    '.KKKKK..KKKKK.',
  ],
  compost_box: [
    '...KK....KK...',
    '..KGGK..KLLK..',
    '....KKKKKK....',
    '.KKKKKKKKKKKK.',
    '.KBBBBBBBBBBK.',
    '.KMMMMMMMMMMK.',
    '.KBBBBBBBBBBK.',
    '.KKKKKKKKKKKK.',
  ],
  burn_pile: [
    '...KKKKKKKK...',
    '..KRRWWWWWRK..',
    '.KRWWKOOOWWRK.',
    '.KRWKROOOWWRK.',
    '.KRWWOYORKWRK.',
    '.KRWWOOOWRWRK.',
    '..KRWWWWWWRK..',
    '...KKKKKKKK...',
  ],
  waste_scale: [
    '.KKKKKKKKKKKK.',
    '.KYYYYYYYYYYK.',
    '..KKKKKKKKKK..',
    '..KWWWWWWWWK..',
    '..KWKKKKKKWK..',
    '..KWKWWGGKWK..',
    '..KWKKKKKKWK..',
    '..KKKKKKKKKK..',
  ],
};

/**
 * 16-bit Pixel Prop Sprites placed inside the 2D Click-and-Point canvas
 */
export function ScenePropSprite({ prop }: { prop: PropType }) {
  const rows = PROP_ART[prop] ?? PROP_ART.waste_scale;
  return <PixelGrid rows={rows} palette={PROP_PALETTE} size={42} className="w-10 h-auto" />;
}

const ECO_BADGE_PALETTE: Record<string, string> = {
  K: '#1E3124',
  Y: '#F4D35E',
  D: '#D4A437',
  W: '#FAFDF8',
  E: '#EFF6EC',
  G: '#3A7D54',
  L: '#79C48D',
};

const ECO_BADGE_ROWS: string[] = [
  '......KKKKKK......',
  '....KKYYYYYYKK....',
  '...KYYWWWWWWYYK...',
  '..KYWWEEEEEEWWYK..',
  '.KYWEEEEKKEEEEWYK.',
  '.KYWEEKKYYKKEEWYK.',
  '.KYWEKKGKKLKKEWYK.',
  '.KYWEKGGKKLLKEWYK.',
  '.KYWEEKKGGKKEEWYK.',
  '.KYWEEEEGGEEEEWYK.',
  '..KYWWGGGGGGWWYK..',
  '...KYYDDDDDDYYK...',
  '....KKYYYYYYKK....',
  '....KGGKKKKGGK....',
  '...KGGGK..KGGGK...',
  '...KGGK....KGGK...',
  '...K.K......K.K...',
];

/**
 * Pixel-Art Special Badge: Eco Guardian (Penjaga Bumi)
 */
export function EcoGuardianBadgeSvg({ size = 128, unlocked = true }: { size?: number; unlocked?: boolean }) {
  return (
    <div
      className={unlocked ? 'inline-block drop-shadow-[4px_4px_0_rgba(58,125,84,0.28)]' : 'inline-block opacity-40 grayscale'}
    >
      <PixelGrid
        rows={ECO_BADGE_ROWS}
        palette={ECO_BADGE_PALETTE}
        size={size}
        label="Eco Guardian Special Pixel Badge"
      />
    </div>
  );
}

const CAUTION_BADGE_PALETTE: Record<string, string> = {
  K: '#1E3124',
  Y: '#F4D35E',
  A: '#D97706',
  B: '#B45309',
  W: '#FFFBEB',
  C: '#FEF3C7',
};

const CAUTION_BADGE_ROWS: string[] = [
  '.....KKKKKKKK.....',
  '...KKCCCCCCCCKK...',
  '..KCCWWWWWWWWCCK..',
  '..KCWWWWKKWWWWCK..',
  '..KCWWWKYKKWWWCK..',
  '..KCWWKYYYYKWWCK..',
  '..KCWWKYYKYYWWCK..',
  '..KCWKYYYKKYWKCK..',
  '..KCWKYYYYYYWKCK..',
  '..KCWKYYKKYYWKCK..',
  '...KCKYYYYYYKCK...',
  '...KCCKKKKKKCCK...',
  '....KCCCCCCCCK....',
  '....KBBKKKKAAK....',
  '...KBBBK..KAAAK...',
  '...KBBK....KAAK...',
  '...K.K......K.K...',
];

/**
 * Pixel-Art Cautionary Badge: Wake-Up Call (Tanda Waspada)
 */
export function CautionaryBadgeSvg({ size = 128, unlocked = true }: { size?: number; unlocked?: boolean }) {
  return (
    <div
      className={unlocked ? 'inline-block drop-shadow-[4px_4px_0_rgba(180,83,9,0.25)]' : 'inline-block opacity-40 grayscale'}
    >
      <PixelGrid
        rows={CAUTION_BADGE_ROWS}
        palette={CAUTION_BADGE_PALETTE}
        size={size}
        label="Wake-Up Call Cautionary Pixel Badge"
      />
    </div>
  );
}
