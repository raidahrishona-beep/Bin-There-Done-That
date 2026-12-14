import { useState, useMemo } from 'react';
import { ExternalLink, Search, RotateCcw, MapPin } from 'lucide-react';
import {
  VOLUNTEER_OPPORTUNITIES,
  CLEANUP_PREP_TIPS,
  type VolunteerRegion,
  type VolunteerFocus,
} from '../data/volunteerData';
import {
  PixelCloud,
  PixelSun,
  PixelGrassStrip,
  LeafSprigAccent,
  PixelEcoMotif,
  type EcoMotifType,
} from './EcoDecorations';

const REGION_OPTIONS: ('All Regions' | VolunteerRegion)[] = [
  'All Regions',
  'Nationwide',
  'Bali',
  'Java',
  'Sulawesi & Eastern Indonesia',
];

const FOCUS_OPTIONS: ('All Focus' | VolunteerFocus)[] = [
  'All Focus',
  'River & Beach Cleanup',
  'Waste Sorting & Recycling',
  'Youth & Education',
  'Reforestation',
];

const PREP_MOTIFS: EcoMotifType[] = ['sunflower', 'river', 'sprout'];

const FOCUS_MOTIF: Record<VolunteerFocus, EcoMotifType> = {
  'River & Beach Cleanup': 'river',
  'Waste Sorting & Recycling': 'sprout',
  'Youth & Education': 'sunflower',
  Reforestation: 'tree',
};

export function VolunteerPage() {
  const [selectedRegion, setSelectedRegion] = useState<'All Regions' | VolunteerRegion>(
    'All Regions'
  );
  const [selectedFocus, setSelectedFocus] = useState<'All Focus' | VolunteerFocus>('All Focus');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredOrgs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return VOLUNTEER_OPPORTUNITIES.filter((org) => {
      const regionMatch = selectedRegion === 'All Regions' || org.region === selectedRegion;
      const focusMatch = selectedFocus === 'All Focus' || org.focus === selectedFocus;
      const queryMatch =
        !q ||
        org.name.toLowerCase().includes(q) ||
        org.locationDetail.toLowerCase().includes(q) ||
        org.summary.toLowerCase().includes(q) ||
        org.focus.toLowerCase().includes(q);
      return regionMatch && focusMatch && queryMatch;
    });
  }, [selectedRegion, selectedFocus, searchQuery]);

  const handleResetFilters = () => {
    setSelectedRegion('All Regions');
    setSelectedFocus('All Focus');
    setSearchQuery('');
  };

  return (
    <div>
      {/* Lush Sunlit Pixel Meadow Header */}
      <section className="relative bg-sunlit-meadow py-12 sm:py-16 overflow-hidden">
        <PixelCloud size={80} className="hidden md:block absolute top-6 right-28 opacity-80" />
        <PixelSun size={60} className="hidden sm:block absolute top-5 right-8 opacity-90" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="max-w-3xl eco-card p-6 sm:p-8 bg-[#FAFDF8]/95">
            <div className="flex items-center gap-3 mb-2">
              <p className="font-pixel text-sm font-bold text-[#2E6744]">
                Real-World Environmental Action · Indonesia
              </p>
              <LeafSprigAccent className="w-16 h-6 hidden sm:block" />
            </div>
            <h1 className="font-pixel text-3xl sm:text-5xl font-bold tracking-tight text-[#1E3124] leading-[1.1] mb-4">
              Volunteering Opportunities Across Indonesia
            </h1>
            <p className="text-sm sm:text-base text-[#2F4536] leading-relaxed">
              Ready to take what you learned beyond the screen? Join active Indonesian river-cleanup
              crews, zero-waste centers, youth eco-movements, and mangrove planting communities—each
              linking directly to their official website.
            </p>
          </div>

          {/* 3-Column First-Time Volunteer Prep Strip */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
            {CLEANUP_PREP_TIPS.map((tip, idx) => (
              <div
                key={tip.title}
                className="eco-card p-5 flex items-start gap-4 bg-[#FAFDF8]"
              >
                <div className="p-2.5 bg-[#E2F1DB] border-2 border-[#1E3124] shrink-0">
                  <PixelEcoMotif type={PREP_MOTIFS[idx % PREP_MOTIFS.length]} size={32} />
                </div>
                <div>
                  <p className="font-pixel tabular-nums text-xs font-bold text-[#2E6744] mb-1">
                    0{idx + 1}. Volunteer Prep
                  </p>
                  <h2 className="font-pixel text-base font-bold text-[#1E3124] mb-1">{tip.title}</h2>
                  <p className="text-xs sm:text-sm text-[#3A5241] leading-relaxed">{tip.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PixelGrassStrip />

      {/* Filters & Directory on Meadow Grid */}
      <section className="bg-meadow-pattern pt-10 pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="eco-card p-5 sm:p-6 mb-8 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-[#3A5241] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by organization, city, or activity..."
                  aria-label="Search volunteering organizations in Indonesia"
                  className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border-2 border-[#1E3124] text-[#1E3124] placeholder:text-[#5B7262]"
                />
              </div>

              <div className="flex items-center gap-4 text-sm text-[#2F4536]">
                <span className="font-pixel tabular-nums font-bold">
                  Showing {filteredOrgs.length} / {VOLUNTEER_OPPORTUNITIES.length} groups
                </span>
                {(selectedRegion !== 'All Regions' ||
                  selectedFocus !== 'All Focus' ||
                  searchQuery.trim() !== '') && (
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="inline-flex items-center gap-1.5 font-pixel text-sm font-bold text-[#2E6744] hover:text-[#1E3124] whitespace-nowrap cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset</span>
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
              <span className="font-pixel text-xs font-bold text-[#1E3124] sm:w-20 shrink-0">
                Region
              </span>
              <div className="flex flex-wrap gap-2">
                {REGION_OPTIONS.map((region) => {
                  const active = selectedRegion === region;
                  return (
                    <button
                      key={region}
                      type="button"
                      onClick={() => setSelectedRegion(region)}
                      className={`font-pixel px-3 py-1.5 text-xs font-bold border-2 border-[#1E3124] transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-[#3A7D54] text-white shadow-[2px_2px_0_#1E3124]'
                          : 'bg-[#E2F1DB] text-[#1E3124] hover:bg-[#CFE6C5]'
                      }`}
                    >
                      {region}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
              <span className="font-pixel text-xs font-bold text-[#1E3124] sm:w-20 shrink-0">
                Focus
              </span>
              <div className="flex flex-wrap gap-2">
                {FOCUS_OPTIONS.map((focus) => {
                  const active = selectedFocus === focus;
                  return (
                    <button
                      key={focus}
                      type="button"
                      onClick={() => setSelectedFocus(focus)}
                      className={`font-pixel px-3 py-1.5 text-xs font-bold border-2 border-[#1E3124] transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-[#F3D158] text-[#1E3124] shadow-[2px_2px_0_#1E3124]'
                          : 'bg-[#FEF8CF] text-[#2F4536] hover:bg-[#F7E594]'
                      }`}
                    >
                      {focus}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {filteredOrgs.length === 0 ? (
            <div className="eco-card p-12 text-center">
              <p className="font-pixel text-xl font-bold text-[#1E3124] mb-2">
                No matching volunteering groups found
              </p>
              <p className="text-sm text-[#3A5241] mb-6">
                Try clearing one of your filters or searching a broader Indonesian region.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="pixel-btn px-5 py-2.5 text-sm font-bold text-white bg-[#3A7D54] hover:bg-[#2E6744] cursor-pointer"
              >
                Show All Organizations
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredOrgs.map((org, idx) => (
                <article
                  key={org.id}
                  className="eco-card overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    {/* Colored Field-Card Top Ribbon */}
                    <div
                      className={`px-5 py-2.5 border-b-2 border-[#1E3124] flex items-center justify-between gap-2 ${
                        idx % 2 === 0 ? 'bg-[#E2F1DB]' : 'bg-[#FEF8CF]'
                      }`}
                    >
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#1E3124] font-pixel font-bold">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-[#2E6744]" />
                          {org.locationDetail}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{org.focus}</span>
                      </div>
                      <PixelEcoMotif type={FOCUS_MOTIF[org.focus]} size={24} />
                    </div>

                    <div className="p-6">
                      <h2 className="font-pixel text-xl sm:text-2xl font-bold text-[#1E3124] mb-2.5">
                        {org.name}
                      </h2>
                      <p className="text-sm text-[#2F4536] leading-relaxed mb-5">{org.summary}</p>

                      <div className="p-4 bg-[#FAFDF8] border-2 border-[#C9DFC1]">
                        <p className="font-pixel text-xs font-bold text-[#2E6744] mb-2">
                          How Volunteers Help
                        </p>
                        <ul className="space-y-1.5 text-sm text-[#2F4536]">
                          {org.activities.map((act) => (
                            <li key={act} className="flex items-start gap-2">
                              <span className="text-[#3A7D54] font-bold" aria-hidden="true">
                                ▶
                              </span>
                              <span>{act}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="px-6 py-4 bg-[#F4FAF0] border-t-2 border-[#1E3124] flex items-center justify-between gap-4">
                    <span className="font-pixel text-xs font-semibold text-[#3A5241] truncate">
                      {org.websiteLabel}
                    </span>
                    <a
                      href={org.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pixel-btn inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-[#1E3124] bg-[#F3D158] hover:bg-[#E8C13E] whitespace-nowrap shrink-0"
                    >
                      <span>Visit Website</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
