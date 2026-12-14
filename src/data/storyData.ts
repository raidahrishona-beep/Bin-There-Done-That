export type PropType =
  | 'woven_bag'
  | 'plastic_pile'
  | 'fruit_crate'
  | 'refill_jug'
  | 'sorting_bins'
  | 'canteen_table'
  | 'floating_bottles'
  | 'river_barrier'
  | 'litter_bank'
  | 'battery_jar'
  | 'oil_bottle'
  | 'kitchen_compost'
  | 'waste_scale'
  | 'compost_box'
  | 'burn_pile';

export interface PathPoint {
  x: number;
  y: number;
}

export interface StoryChoice {
  id: string;
  label: string;
  isSmart: boolean;
  spriteReaction: 'happy' | 'worried';
  outcomeText: string;
  lessonSummary: string;
  consequenceTag: string;
}

export interface SceneHotspot {
  id: string;
  label: string;
  prop: PropType;
  xPercent: number;
  yPercent: number;
  /** Target point along the chapter's walking path where Raka stops to inspect this object */
  standPoint: PathPoint;
  kind: 'clue' | 'decision';
  speaker: 'Raka' | 'Kiko';
  dialogue: string;
  choices?: StoryChoice[];
}

export interface StoryChapter {
  id: string;
  chapterNumber: number;
  title: string;
  indonesianTitle: string;
  location: string;
  backdrop: string;
  /** Polyline coordinates (% of 16:9 scene) tracing the exact painted walking path */
  pathWaypoints: PathPoint[];
  /** Starting progress (0 to 1) along pathWaypoints */
  startT: number;
  introLine: string;
  hotspots: SceneHotspot[];
}

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'pasar-pagi',
    chapterNumber: 1,
    title: 'Morning Market',
    indonesianTitle: 'Pasar Pagi',
    location: 'Neighborhood Fruit & Produce Stalls',
    backdrop: '/src/assets/images/pixel_pasar_pagi_1797239831768.jpg',
    pathWaypoints: [
      { x: 11, y: 88 },
      { x: 50, y: 88 },
      { x: 88, y: 87 },
    ],
    startT: 0.06,
    introLine:
      'Good morning! Click along the cobblestone street or click market stalls to explore clues, then visit the Checkout Stall for your first eco choice.',
    hotspots: [
      {
        id: 'pasar-bag-clue',
        label: 'Woven Baskets',
        prop: 'woven_bag',
        xPercent: 25,
        yPercent: 68,
        standPoint: { x: 25, y: 88 },
        kind: 'clue',
        speaker: 'Kiko',
        dialogue:
          'Look at these woven bamboo baskets and cloth tote bags! One sturdy reusable bag can replace hundreds of thin single-use plastic bags every year.',
      },
      {
        id: 'pasar-fruit-clue',
        label: 'Fruit Crate',
        prop: 'fruit_crate',
        xPercent: 51,
        yPercent: 68,
        standPoint: { x: 51, y: 88 },
        kind: 'clue',
        speaker: 'Raka',
        dialogue:
          'Bu Sari trims mango stems and banana leaves into her organic bucket so her neighbor can turn them into garden compost instead of landfill trash.',
      },
      {
        id: 'pasar-decision',
        label: 'Checkout Stall',
        prop: 'plastic_pile',
        xPercent: 78,
        yPercent: 68,
        standPoint: { x: 78, y: 87 },
        kind: 'decision',
        speaker: 'Raka',
        dialogue:
          'We bought mangos, tempeh, and leafy greens! The vendor reaches for four thin plastic bags to pack each item separately. What should we do?',
        choices: [
          {
            id: 'pasar-good',
            label: 'Use our reusable cloth tote & place greens directly inside',
            isSmart: true,
            spriteReaction: 'happy',
            outcomeText:
              'Awesome! You just prevented four single-use plastic bags from ending up in neighborhood drains and rivers.',
            lessonSummary: 'Bringing reusable bags stops single-use plastic waste before it even starts.',
            consequenceTag: 'Plastic bags avoided',
          },
          {
            id: 'pasar-bad-1',
            label: 'Take all four plastic bags because they are free and quick',
            isSmart: false,
            spriteReaction: 'worried',
            outcomeText:
              'Thin market plastic bags tear easily and are rarely recycled—most blow into waterways or sit in landfills for centuries.',
            lessonSummary: 'Thin single-use plastic bags clog street drains and break into microplastics.',
            consequenceTag: 'Single-use plastic added',
          },
          {
            id: 'pasar-bad-2',
            label: 'Ask for double-layered plastic bags so nothing leaks',
            isSmart: false,
            spriteReaction: 'worried',
            outcomeText:
              'Double-bagging creates eight thin plastic bags from one short trip! A washable cloth bag with a small food box works far better.',
            lessonSummary: 'Double-bagging multiplies low-value plastic waste that waste banks cannot accept.',
            consequenceTag: 'Excess plastic packaging',
          },
        ],
      },
    ],
  },
  {
    id: 'school-yard',
    chapterNumber: 2,
    title: 'School Canteen',
    indonesianTitle: 'Kantin Sekolah',
    location: 'Courtyard & Lunch Pavilion',
    backdrop: '/src/assets/images/pixel_school_yard_1797239832168.jpg',
    pathWaypoints: [
      { x: 18, y: 88 },
      { x: 46, y: 88 },
      { x: 82, y: 88 },
    ],
    startT: 0.08,
    introLine:
      'Lunch break just ended! Walk across the stone-tiled courtyard to check the Water Refill and Sorting Bins, then head to the Lunch Table.',
    hotspots: [
      {
        id: 'school-refill-clue',
        label: 'Water Refill',
        prop: 'refill_jug',
        xPercent: 26,
        yPercent: 68,
        standPoint: { x: 26, y: 88 },
        kind: 'clue',
        speaker: 'Kiko',
        dialogue:
          'Bringing a personal tumbler to the refill station saves around 150 disposable plastic cups over a single school year!',
      },
      {
        id: 'school-bins-clue',
        label: 'Sorting Bins',
        prop: 'sorting_bins',
        xPercent: 48,
        yPercent: 68,
        standPoint: { x: 48, y: 88 },
        kind: 'clue',
        speaker: 'Raka',
        dialogue:
          'Remember: green is for leftover food & banana leaves, yellow is for clean dry bottles, and gray is for greasy wrappers.',
      },
      {
        id: 'school-decision',
        label: 'Lunch Table',
        prop: 'canteen_table',
        xPercent: 74,
        yPercent: 68,
        standPoint: { x: 74, y: 88 },
        kind: 'decision',
        speaker: 'Raka',
        dialogue:
          'On the table are half a bottle of sweet tea, leftover rice, and a greasy foil snack wrapper. How should we clear our lunch?',
        choices: [
          {
            id: 'school-bad-1',
            label: 'Sweep everything together into the nearest bin to hurry back to class',
            isSmart: false,
            spriteReaction: 'worried',
            outcomeText:
              'Oh no! The leftover tea spilled all over the paper and plastic inside the bin, spoiling clean recyclables so they all go to landfill.',
            lessonSummary: 'Mixing liquids and food into dry bins ruins whole batches of recyclable materials.',
            consequenceTag: 'Recyclables contaminated',
          },
          {
            id: 'school-good',
            label: 'Empty the bottle, put rice in Green, clean bottle in Yellow, foil in Gray',
            isSmart: true,
            spriteReaction: 'happy',
            outcomeText:
              'Spot-on sorting! Keeping the bottle empty and dry means the school waste bank can actually recycle it.',
            lessonSummary: 'Emptying liquids and matching each item to its bin keeps recycling streams clean.',
            consequenceTag: 'Clean 3-stream sort',
          },
          {
            id: 'school-bad-2',
            label: 'Put the greasy foil wrapper and full bottle together in the Yellow bin',
            isSmart: false,
            spriteReaction: 'worried',
            outcomeText:
              'Tricky misconception! Greasy multi-layer foil wrappers are residual waste—putting them in the yellow bin contaminates clean plastics.',
            lessonSummary: 'Multi-layer foil sachets belong in Residual, not the Recyclable Yellow bin.',
            consequenceTag: 'Wish-cycling mistake',
          },
        ],
      },
    ],
  },
  {
    id: 'riverside-path',
    chapterNumber: 3,
    title: 'Riverside Footbridge',
    indonesianTitle: 'Tepi Sungai',
    location: 'Village Stream & Wooden Bridge',
    backdrop: '/src/assets/images/pixel_riverside_path_1797239833103.jpg',
    // Traces the dirt trail up to the wooden footbridge, arches across the bridge deck, and continues onto the far bank
    pathWaypoints: [
      { x: 38, y: 92 },
      { x: 26, y: 78 },
      { x: 29, y: 66 },
      { x: 37, y: 59 },
      { x: 48, y: 53 },
      { x: 60, y: 53 },
      { x: 69, y: 58 },
      { x: 78, y: 62 },
      { x: 87, y: 64 },
    ],
    startT: 0.08,
    introLine:
      'On the walk home, follow the dirt trail and cross the wooden footbridge! Click objects along the river and far bank to inspect.',
    hotspots: [
      {
        id: 'river-barrier-clue',
        label: 'Trash Barrier',
        prop: 'river_barrier',
        xPercent: 22,
        yPercent: 58,
        standPoint: { x: 29, y: 66 },
        kind: 'clue',
        speaker: 'Kiko',
        dialogue:
          'Indonesian river teams use floating barriers like this to catch plastic before it reaches the ocean—every piece picked up on land helps!',
      },
      {
        id: 'river-bottles-clue',
        label: 'Drifting Bottles',
        prop: 'floating_bottles',
        xPercent: 54,
        yPercent: 72,
        standPoint: { x: 54, y: 53 },
        kind: 'clue',
        speaker: 'Raka',
        dialogue:
          'These bottles washed down from a street gutter after last night’s rain. Fish and river turtles often mistake soft plastic fragments for food.',
      },
      {
        id: 'river-decision',
        label: 'Litter Pile',
        prop: 'litter_bank',
        xPercent: 83,
        yPercent: 48,
        standPoint: { x: 83, y: 63 },
        kind: 'decision',
        speaker: 'Raka',
        dialogue:
          'There is a pile of dry plastic bottles and snack wrappers right beside the far riverbank path before the afternoon rain arrives. What is our move?',
        choices: [
          {
            id: 'river-bad-1',
            label: 'Kick the pile into the tall grass so the walking path looks neat',
            isSmart: false,
            spriteReaction: 'worried',
            outcomeText:
              'Hiding trash in the bushes does not make it disappear—tonight’s rain will wash it straight into the river and out toward the sea.',
            lessonSummary: 'Hidden roadside litter washes into rivers during tropical rainstorms.',
            consequenceTag: 'Waterway pollution risk',
          },
          {
            id: 'river-bad-2',
            label: 'Leave it there because someone else dropped it, not us',
            isSmart: false,
            spriteReaction: 'worried',
            outcomeText:
              'When everyone waits for someone else, riverside trash piles up fast and blocks drainage channels during monsoon season.',
            lessonSummary: 'Community stewardship starts with picking up even small pieces of litter safely.',
            consequenceTag: 'Unchecked river litter',
          },
          {
            id: 'river-good',
            label: 'Collect the dry bottles in our bag to recycle & bin the wrappers properly',
            isSmart: true,
            spriteReaction: 'happy',
            outcomeText:
              'Hero move! You kept plastic out of the stream and showed neighbors how easy caring for a shared river can be.',
            lessonSummary: 'Collecting dry riverside plastics prevents marine debris and protects local wildlife.',
            consequenceTag: 'Riverbank protected',
          },
        ],
      },
    ],
  },
  {
    id: 'home-kitchen',
    chapterNumber: 4,
    title: 'Home Kitchen',
    indonesianTitle: 'Dapur Rumah',
    location: 'Family Kitchen & Garden Veranda',
    backdrop: '/src/assets/images/pixel_home_kitchen_1797239833979.jpg',
    pathWaypoints: [
      { x: 18, y: 90 },
      { x: 46, y: 90 },
      { x: 74, y: 90 },
    ],
    startT: 0.08,
    introLine:
      'Back home! Walk across the tiled kitchen floor to check the Veggie Bowl and Cooking Oil Jar, then inspect the Old Batteries.',
    hotspots: [
      {
        id: 'kitchen-compost-clue',
        label: 'Veggie Bowl',
        prop: 'kitchen_compost',
        xPercent: 25,
        yPercent: 63,
        standPoint: { x: 25, y: 90 },
        kind: 'clue',
        speaker: 'Kiko',
        dialogue:
          'Carrot tops, shallots, and eggshells belong in our covered kitchen compost caddy—never sealed inside a plastic bag with mixed trash.',
      },
      {
        id: 'kitchen-oil-clue',
        label: 'Cooking Oil Jar',
        prop: 'oil_bottle',
        xPercent: 47,
        yPercent: 63,
        standPoint: { x: 47, y: 90 },
        kind: 'clue',
        speaker: 'Raka',
        dialogue:
          'Never pour used cooking oil (minyak jelantah) down the sink! Cooled oil in a bottle can be turned into biodiesel or eco-soap.',
      },
      {
        id: 'kitchen-decision',
        label: 'Old Batteries',
        prop: 'battery_jar',
        xPercent: 72,
        yPercent: 66,
        standPoint: { x: 72, y: 90 },
        kind: 'decision',
        speaker: 'Raka',
        dialogue:
          'Our flashlight stopped working and has four dead AA batteries inside. How should we dispose of these batteries?',
        choices: [
          {
            id: 'kitchen-good',
            label: 'Tape the battery ends and store them in a labeled B3 jar for hazardous drop-off',
            isSmart: true,
            spriteReaction: 'happy',
            outcomeText:
              'Brilliant! Treating batteries as B3 hazardous waste keeps toxic heavy metals out of our soil and drinking water.',
            lessonSummary: 'Batteries are B3 hazardous waste and must be isolated for proper drop-off.',
            consequenceTag: 'Toxic leachate prevented',
          },
          {
            id: 'kitchen-bad-1',
            label: 'Drop them into the regular kitchen trash bag—they are small anyway',
            isSmart: false,
            spriteReaction: 'worried',
            outcomeText:
              'Even tiny batteries corrode in landfills and leak toxic cadmium, zinc, and mercury into nearby groundwater.',
            lessonSummary: 'Small batteries still release harmful heavy metals when dumped in regular landfills.',
            consequenceTag: 'Hazardous B3 mixed',
          },
          {
            id: 'kitchen-bad-2',
            label: 'Put them in the Yellow Recyclable bin with aluminum cans',
            isSmart: false,
            spriteReaction: 'worried',
            outcomeText:
              'Careful! Household batteries are hazardous B3 waste and can spark fires in regular recycling sorting trucks.',
            lessonSummary: 'Batteries do not belong in standard yellow recycling bins—they need B3 collection.',
            consequenceTag: 'B3 sorting hazard',
          },
        ],
      },
    ],
  },
  {
    id: 'waste-bank',
    chapterNumber: 5,
    title: 'Village Waste Bank',
    indonesianTitle: 'Bank Sampah Desa',
    location: 'Community Garden & Sorting Pavilion',
    backdrop: '/src/assets/images/pixel_waste_bank_1797239834110.jpg',
    pathWaypoints: [
      { x: 12, y: 83 },
      { x: 48, y: 83 },
      { x: 86, y: 82 },
    ],
    startT: 0.08,
    introLine:
      'Final stop! Walk along the garden path past the No-Burn Sign and Compost Boxes, then visit the Bank Sampah Weigh Counter!',
    hotspots: [
      {
        id: 'bank-burn-clue',
        label: 'No-Burn Sign',
        prop: 'burn_pile',
        xPercent: 20,
        yPercent: 62,
        standPoint: { x: 20, y: 83 },
        kind: 'clue',
        speaker: 'Raka',
        dialogue:
          'Burning plastic and yard trash releases toxic dioxins and fine smoke into the air that harms everyone’s lungs—sorting is always safer.',
      },
      {
        id: 'bank-decision',
        label: 'Weigh Counter',
        prop: 'waste_scale',
        xPercent: 48,
        yPercent: 61,
        standPoint: { x: 48, y: 83 },
        kind: 'decision',
        speaker: 'Raka',
        dialogue:
          'We have clean flattened PET bottles, dry cardboard, and a bag of fruit peels ready. How should we finish our eco-mission?',
        choices: [
          {
            id: 'bank-bad-1',
            label: 'Dump all three bags together behind the fence so we can head home fast',
            isSmart: false,
            spriteReaction: 'worried',
            outcomeText:
              'Dumping unsorted bags creates a rotting mess that attracts pests and undoes all the hard work of the community volunteers.',
            lessonSummary: 'Following through with sorted drop-offs ensures materials actually get recycled.',
            consequenceTag: 'Unsorted dumping',
          },
          {
            id: 'bank-good',
            label: 'Place fruit peels in the Compost Box & weigh clean bottles + cardboard at the Bank',
            isSmart: true,
            spriteReaction: 'happy',
            outcomeText:
              'Mission complete! The bottles and cardboard are logged into our community savings book, and the peels will feed the garden!',
            lessonSummary: 'Composting organics and weighing clean recyclables closes the circular waste loop.',
            consequenceTag: 'Circular waste bank loop',
          },
          {
            id: 'bank-bad-2',
            label: 'Burn the dry cardboard and plastic together in a backyard pile to shrink it',
            isSmart: false,
            spriteReaction: 'worried',
            outcomeText:
              'Burning plastic releases hazardous chemical fumes and micro-soot that linger in neighborhood air and settle on garden food.',
            lessonSummary: 'Open burning of trash creates toxic air pollution—never burn plastic or mixed waste.',
            consequenceTag: 'Toxic open burning',
          },
        ],
      },
      {
        id: 'bank-compost-clue',
        label: 'Compost Boxes',
        prop: 'compost_box',
        xPercent: 81,
        yPercent: 62,
        standPoint: { x: 81, y: 82 },
        kind: 'clue',
        speaker: 'Kiko',
        dialogue:
          'Smell that fresh earthy soil! These wooden compost bays turn neighborhood leaves and fruit peels into fertilizer for the community garden.',
      },
    ],
  },
];

export const CAUTIONARY_EXPLANATIONS = [
  {
    title: '01. Mixed Trash Creates Landfill Methane',
    body: 'When wet food scraps are buried beneath plastic bags in overcrowded landfills (TPA), they decompose without oxygen and release methane—a powerful greenhouse gas—while soaking dry paper and plastic so they can no longer be recycled.',
  },
  {
    title: '02. Unsorted B3 Waste Poisons Soil & Water',
    body: 'Household hazardous items like AA batteries, CFL bulbs, and old electronics leak heavy metals such as lead, mercury, and cadmium. Even small amounts seep into groundwater and neighborhood wells when tossed into ordinary bins.',
  },
  {
    title: '03. Loose Plastics Block Rivers & Harm Marine Life',
    body: 'Indonesia’s tropical rainstorms rapidly carry roadside plastic bags and sachets into urban drainage canals and rivers. This triggers local flooding and sends microplastics directly into coastal ecosystems.',
  },
  {
    title: '04. Three Easy Habits You Can Start Today',
    body: 'Keep two simple bins at home (wet organic vs. clean dry recyclables), carry a reusable tumbler and cloth bag when shopping, and store used batteries in a small dry jar for a B3 drop-off point.',
  },
];
