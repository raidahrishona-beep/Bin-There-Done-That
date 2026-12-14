export type VolunteerRegion = 'Nationwide' | 'Bali' | 'Java' | 'Sulawesi & Eastern Indonesia';
export type VolunteerFocus =
  | 'River & Beach Cleanup'
  | 'Waste Sorting & Recycling'
  | 'Youth & Education'
  | 'Reforestation';

export interface VolunteerOpportunity {
  id: string;
  name: string;
  region: VolunteerRegion;
  locationDetail: string;
  focus: VolunteerFocus;
  summary: string;
  activities: string[];
  websiteUrl: string;
  websiteLabel: string;
}

export const VOLUNTEER_OPPORTUNITIES: VolunteerOpportunity[] = [
  {
    id: 'sungai-watch',
    name: 'Sungai Watch',
    region: 'Bali',
    locationDetail: 'Bali & East Java',
    focus: 'River & Beach Cleanup',
    summary:
      'Installs floating trash barriers across Indonesian rivers to stop plastic from reaching the ocean, and hosts regular community emergency cleanups.',
    activities: ['Weekly river & beach cleanups', 'Sorting collected plastics at recovery stations'],
    websiteUrl: 'https://sungai.watch',
    websiteLabel: 'sungai.watch',
  },
  {
    id: 'divers-clean-action',
    name: 'Divers Clean Action (DCA)',
    region: 'Nationwide',
    locationDetail: 'Kepulauan Seribu & Nationwide',
    focus: 'River & Beach Cleanup',
    summary:
      'Youth-led marine conservation organization running underwater and coastal cleanups, marine debris research, and community waste education.',
    activities: ['Coastal & island cleanups', 'Youth volunteer & marine research internships'],
    websiteUrl: 'https://www.diverscleanaction.org',
    websiteLabel: 'diverscleanaction.org',
  },
  {
    id: 'waste4change',
    name: 'Waste4Change',
    region: 'Java',
    locationDetail: 'Bekasi, Jakarta, Surabaya & Nationwide',
    focus: 'Waste Sorting & Recycling',
    summary:
      'Responsible waste management social enterprise promoting zero-waste-to-landfill sorting, recycling drop-offs, and circular economy education.',
    activities: ['Community sorting campaigns', 'Sustainability internships & Send Your Waste program'],
    websiteUrl: 'https://waste4change.com',
    websiteLabel: 'waste4change.com',
  },
  {
    id: 'role-zerowaste',
    name: 'R.O.L.E. Foundation — ZeroWaste Center',
    region: 'Bali',
    locationDetail: 'Nusa Dua & South Bali',
    focus: 'Waste Sorting & Recycling',
    summary:
      'Operates an interactive ZeroWaste Center teaching practical waste segregation, composting, soap recycling, and monthly coastal cleanups.',
    activities: ['Monthly beach cleanups', 'Hands-on composting & sorting workshops'],
    websiteUrl: 'https://zerowastecenter.org',
    websiteLabel: 'zerowastecenter.org',
  },
  {
    id: 'pandawara-group',
    name: 'Pandawara Group',
    region: 'Nationwide',
    locationDetail: 'Bandung & Nationwide',
    focus: 'River & Beach Cleanup',
    summary:
      'Grassroots youth environmental movement mobilizing thousands of local volunteers to clear heavily clogged rivers, gutters, and coastlines across Indonesia.',
    activities: ['Large-scale public river cleanups', 'Neighborhood waterway restoration drives'],
    websiteUrl: 'https://www.pandawaragroup.com',
    websiteLabel: 'pandawaragroup.com',
  },
  {
    id: 'greeneration-foundation',
    name: 'Greeneration Foundation',
    region: 'Java',
    locationDetail: 'Bandung & Nationwide',
    focus: 'Youth & Education',
    summary:
      'Non-profit advancing sustainable consumption and responsible waste behavior through youth outreach, school toolkits, and community eco-campaigns.',
    activities: ['Eco-campaign volunteer programs', 'Environmental literacy workshops'],
    websiteUrl: 'https://www.greeneration.id',
    websiteLabel: 'greeneration.id',
  },
  {
    id: 'bye-bye-plastic-bags',
    name: 'Bye Bye Plastic Bags',
    region: 'Nationwide',
    locationDetail: 'Bali, Jakarta, Bandung, Malang & Medan',
    focus: 'Youth & Education',
    summary:
      'Student-founded movement empowering young people across Indonesian cities to eliminate single-use plastic bags through school visits and cleanups.',
    activities: ['Join a local city youth chapter', 'School presentations & market bag swaps'],
    websiteUrl: 'https://byebyeplasticbags.org',
    websiteLabel: 'byebyeplasticbags.org',
  },
  {
    id: 'lindungihutan',
    name: 'LindungiHutan',
    region: 'Nationwide',
    locationDetail: 'Semarang & 30+ Planting Sites',
    focus: 'Reforestation',
    summary:
      'Crowd-planting conservation platform connecting everyday volunteers with coastal mangrove planting and forest restoration projects across Indonesia.',
    activities: ['Relawan tree & mangrove planting days', 'Community conservation fundraisers'],
    websiteUrl: 'https://lindungihutan.com',
    websiteLabel: 'lindungihutan.com',
  },
  {
    id: 'ecoranger-indonesia',
    name: 'EcoRanger Indonesia',
    region: 'Java',
    locationDetail: 'Banyuwangi, Lombok & Tourism Hubs',
    focus: 'Waste Sorting & Recycling',
    summary:
      'Partners with local residents at coastal tourism destinations to build working waste sorting hubs and keep beaches clean year-round.',
    activities: ['Destination waste sorting hubs', 'Local tourism waste education'],
    websiteUrl: 'https://ecoranger.id',
    websiteLabel: 'ecoranger.id',
  },
  {
    id: 'no-trash-triangle',
    name: 'No-Trash Triangle Initiative',
    region: 'Sulawesi & Eastern Indonesia',
    locationDetail: 'North Sulawesi & Coral Triangle',
    focus: 'River & Beach Cleanup',
    summary:
      'Protects Coral Triangle reefs by setting up village waste collection systems, river plastic interception, and local student eco-clubs.',
    activities: ['Coastal reef-area cleanups', 'Village waste collection & school outreach'],
    websiteUrl: 'https://www.no-trashtriangle.org',
    websiteLabel: 'no-trashtriangle.org',
  },
  {
    id: 'world-cleanup-day-id',
    name: 'World Cleanup Day Indonesia (via Indorelawan)',
    region: 'Nationwide',
    locationDetail: '38 Provinces Across Indonesia',
    focus: 'River & Beach Cleanup',
    summary:
      'Indonesia’s largest annual coordinated cleanup movement connecting local volunteers, schools, and communities through the Indorelawan platform.',
    activities: ['Annual nationwide cleanup actions', 'Local city chapter coordination'],
    websiteUrl: 'https://www.indorelawan.org',
    websiteLabel: 'indorelawan.org',
  },
];

export const CLEANUP_PREP_TIPS = [
  {
    title: 'Wear Closed Shoes & Sun Gear',
    detail: 'Sturdy sneakers or boots, a sun hat, and breathable sleeves keep you safe on riverbanks and beaches.',
  },
  {
    title: 'Pack a Refillable Tumbler',
    detail: 'Stay hydrated in Indonesia’s tropical warmth without creating new single-use bottle waste.',
  },
  {
    title: 'Bring Reusable Work Gloves',
    detail: 'Thick cotton or rubber-grip gloves protect your hands when sorting glass, cans, or wet plastics.',
  },
];
