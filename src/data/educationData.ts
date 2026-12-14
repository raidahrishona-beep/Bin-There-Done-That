export type WasteBinId = 'organic' | 'recyclable' | 'b3' | 'residual';

export interface WasteCategory {
  id: WasteBinId;
  name: string;
  indonesianName: string;
  binLabel: string;
  tagline: string;
  decompositionTime: string;
  surfaceBg: string;
  borderColor: string;
  accentText: string;
  accentSwatch: string;
  examples: string[];
  prepSteps: string[];
  whatItBecomes: string;
  whyItMatters: string;
}

export interface SortingItem {
  id: string;
  name: string;
  indonesianHint: string;
  correctBin: WasteBinId;
  tip: string;
  decomposeNote: string;
}

export const HERO_ILLUSTRATION_URL = '/src/assets/images/pixel_hero_eco_village_1797240386123.jpg';

export interface NatureImpactItem {
  id: string;
  motif: 'tree' | 'river' | 'sunflower' | 'sprout';
  stat: string;
  title: string;
  detail: string;
}

export const NATURE_IMPACT_CARDS: NatureImpactItem[] = [
  {
    id: 'soil',
    motif: 'sprout',
    stat: '50%+ Organic',
    title: 'Feed Gardens, Not Landfills',
    detail:
      'Over half of Indonesian household waste is organic kitchen scraps that can enrich community soil instead of generating landfill methane.',
  },
  {
    id: 'rivers',
    motif: 'river',
    stat: 'Clean Waterways',
    title: 'Keep Rivers Flowing Clear',
    detail:
      'Sorting dry plastics and avoiding single-use bags stops debris from washing into urban canals, rivers, and coral reefs during monsoon rains.',
  },
  {
    id: 'forests',
    motif: 'tree',
    stat: 'Less Virgin Paper',
    title: 'Protect Tropical Forests',
    detail:
      'Keeping cardboard and notebooks dry and separate from wet food lets local waste banks recycle paper fibers again and again.',
  },
  {
    id: 'community',
    motif: 'sunflower',
    stat: '10,000+ Waste Banks',
    title: 'Grow Circular Villages',
    detail:
      'Community Bank Sampah groups across Indonesia turn clean sorted recyclables into neighborhood savings and greener public parks.',
  },
];

export const WASTE_CATEGORIES: WasteCategory[] = [
  {
    id: 'organic',
    name: 'Organic Waste',
    indonesianName: 'Sampah Organik',
    binLabel: 'Green Bin',
    tagline: 'Natural food scraps and garden trimmings that return nutrients to the soil.',
    decompositionTime: '2 weeks – 3 months',
    surfaceBg: 'bg-[#EFF6EC]',
    borderColor: 'border-[#CFE3C8]',
    accentText: 'text-[#2D6442]',
    accentSwatch: '#4C9366',
    examples: [
      'Fruit peels & vegetable trimmings',
      'Coffee grounds & loose tea leaves',
      'Fallen dry leaves & garden twigs',
      'Uncooked rice & leftover meals',
    ],
    prepSteps: [
      'Drain excess broth or soup before placing scraps in the organic bin.',
      'Remove rubber bands, plastic wrappers, and fruit stickers first.',
      'Chop large peels into smaller pieces if you compost at home or use a biopori hole.',
    ],
    whatItBecomes: 'Nutrient-rich garden compost, liquid eco-enzyme cleaner, or black soldier fly (BSF) feed.',
    whyItMatters:
      'Organic waste makes up over half of Indonesian household trash. Keeping it out of landfills prevents methane gas buildup and stops recyclables from getting soggy and unusable.',
  },
  {
    id: 'recyclable',
    name: 'Recyclable Inorganic',
    indonesianName: 'Anorganik Daur Ulang',
    binLabel: 'Yellow Bin',
    tagline: 'Clean plastics, paper, glass, and metals that can be remade into new products.',
    decompositionTime: '50 – 500 years in nature',
    surfaceBg: 'bg-[#FEFCE8]',
    borderColor: 'border-[#EFE2A4]',
    accentText: 'text-[#7C5E10]',
    accentSwatch: '#E8C13E',
    examples: [
      'PET drink bottles & rinsed HDPE jugs',
      'Clean cardboard boxes & notebooks',
      'Aluminum beverage cans & tin cans',
      'Glass bottles & intact food jars',
    ],
    prepSteps: [
      'Empty and give bottles or cans a quick rinse so they stay odor-free.',
      'Dry items briefly, then flatten cardboard boxes and crush plastic bottles to save space.',
      'Bring clean sorted batches to your local Bank Sampah (Community Waste Bank).',
    ],
    whatItBecomes: 'Recycled paper pulp, polyester fiber for bags, new aluminum cans, and melted glass bottles.',
    whyItMatters:
      'Clean, dry recyclables hold real economic value at community waste banks and dramatically cut the demand for virgin plastic and raw timber.',
  },
  {
    id: 'b3',
    name: 'Hazardous Household (B3)',
    indonesianName: 'Sampah B3 (Berbahaya)',
    binLabel: 'Red Drop-Off',
    tagline: 'Toxic, flammable, or chemical items that must never mix with everyday trash.',
    decompositionTime: 'Never safely breaks down',
    surfaceBg: 'bg-[#FDF4F0]',
    borderColor: 'border-[#ECCAC0]',
    accentText: 'text-[#9A3412]',
    accentSwatch: '#C85A32',
    examples: [
      'Used AA / AAA batteries & phone batteries',
      'Broken CFL bulbs & fluorescent tubes',
      'Expired medicines & aerosol spray cans',
      'Old chargers, cables & small electronics',
    ],
    prepSteps: [
      'Keep batteries and e-waste in a dry, sealed jar out of direct sunlight.',
      'Tape the metal terminals of used batteries to prevent accidental sparks.',
      'Drop off at municipal B3 collection points, electronics stores, or certified waste banks.',
    ],
    whatItBecomes: 'Safely neutralized chemicals and recovered rare metals such as zinc, copper, and lithium.',
    whyItMatters:
      'A single tossed battery can leak mercury, cadmium, or lead into soil and groundwater, contaminating crops and neighborhood water wells.',
  },
  {
    id: 'residual',
    name: 'Residual Waste',
    indonesianName: 'Sampah Residu',
    binLabel: 'Gray Bin',
    tagline: 'Multi-layered or soiled items that cannot currently be composted or recycled.',
    decompositionTime: '100 – 450+ years',
    surfaceBg: 'bg-[#F5F6F3]',
    borderColor: 'border-[#DCE0D8]',
    accentText: 'text-[#47544B]',
    accentSwatch: '#7E8A81',
    examples: [
      'Multi-layer coffee & snack foil sachets',
      'Greasy food-stained paper & used tissues',
      'Disposable diapers & sanitary items',
      'Styrofoam food containers & worn sponges',
    ],
    prepSteps: [
      'Keep residual items separate so they do not contaminate clean recyclables.',
      'Wrap hygienic waste securely before placing it in the gray residual bin.',
      'Best habit: reduce residual waste at the source by switching to refillable containers.',
    ],
    whatItBecomes: 'Managed landfill or specialized Refuse-Derived Fuel (RDF) where facilities exist.',
    whyItMatters:
      'Shrinking your residual bin is the clearest sign of a low-waste lifestyle—every refill bottle or cloth napkin keeps stubborn multi-layer trash out of landfills.',
  },
];

export const SANDBOX_ITEMS: SortingItem[] = [
  {
    id: 'banana-peel',
    name: 'Banana Peel',
    indonesianHint: 'Kulit Pisang',
    correctBin: 'organic',
    tip: 'Great for home composting or biopori holes—breaks down in just 2–4 weeks.',
    decomposeNote: '2–4 weeks',
  },
  {
    id: 'pet-bottle',
    name: 'Rinsed Water Bottle',
    indonesianHint: 'Botol Plastik PET',
    correctBin: 'recyclable',
    tip: 'Empty, rinse, and flatten it so your local Bank Sampah can recycle the PET resin.',
    decomposeNote: '450 years if littered',
  },
  {
    id: 'used-battery',
    name: 'Used AA Battery',
    indonesianHint: 'Baterai Bekas',
    correctBin: 'b3',
    tip: 'Contains heavy metals! Tape the ends and collect in a dry jar for a B3 drop-off box.',
    decomposeNote: 'Toxic leakage risk',
  },
  {
    id: 'coffee-sachet',
    name: 'Foil Coffee Sachet',
    indonesianHint: 'Sachet Kopi Berlapis',
    correctBin: 'residual',
    tip: 'Fused plastic-and-foil layers are hard to separate. Buy larger refill packs when you can.',
    decomposeNote: '300+ years',
  },
  {
    id: 'cardboard-box',
    name: 'Dry Noodle Carton',
    indonesianHint: 'Kardus Kering',
    correctBin: 'recyclable',
    tip: 'Fold it flat and keep it dry—clean corrugated cardboard is one of the easiest items to recycle.',
    decomposeNote: '2 months (better recycled)',
  },
  {
    id: 'greasy-tissue',
    name: 'Oily Food Tissue',
    indonesianHint: 'Tisu Berminyak',
    correctBin: 'residual',
    tip: 'Oil ruins paper pulp recycling fibers, so soiled tissues go into residual waste.',
    decomposeNote: '2–4 weeks (non-recyclable)',
  },
  {
    id: 'broken-cfl',
    name: 'Burned-Out CFL Bulb',
    indonesianHint: 'Lampu Neon Bekas',
    correctBin: 'b3',
    tip: 'Compact fluorescent bulbs contain trace mercury vapor and require B3 hazardous handling.',
    decomposeNote: 'Hazardous glass & vapor',
  },
  {
    id: 'coffee-grounds',
    name: 'Brewed Coffee Grounds',
    indonesianHint: 'Ampas Kopi',
    correctBin: 'organic',
    tip: 'Nitrogen-rich organic material that plants and compost worms love.',
    decomposeNote: '3–6 weeks',
  },
];

export const BANK_SAMPAH_STEPS = [
  {
    step: '01. Sort & Clean at Home',
    detail:
      'Separate dry recyclables (PET bottles, cardboard, cans, glass) from wet organic kitchen scraps and give bottles a quick rinse.',
  },
  {
    step: '02. Weigh at Your Bank Sampah',
    detail:
      'Bring sorted batches to your neighborhood community waste bank, where volunteers weigh each material category transparently.',
  },
  {
    step: '03. Earn Savings & Cut Landfill',
    detail:
      'Each kilogram converts into community savings credit while ensuring clean raw materials actually reach verified recyclers.',
  },
];
