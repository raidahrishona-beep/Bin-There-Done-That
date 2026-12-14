import { useState, useEffect, useRef } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
  Leaf,
  Clock,
  RefreshCw,
  CheckSquare,
  Square,
} from 'lucide-react';
import {
  HERO_ILLUSTRATION_URL,
  NATURE_IMPACT_CARDS,
  WASTE_CATEGORIES,
  SANDBOX_ITEMS,
  BANK_SAMPAH_STEPS,
  type WasteBinId,
} from '../data/educationData';
import { EcoGuardianBadgeSvg, CautionaryBadgeSvg, RakaSprite, KikoSprite } from './Sprites';
import { PixelCanvasImage } from './PixelCanvasImage';
import {
  PixelBinSvg,
  PixelEcoMotif,
  PixelSandboxItemSvg,
  PixelGrowingPlant,
  PixelCloud,
  PixelSun,
  PixelGrassStrip,
  BotanicalHillDivider,
  LeafSprigAccent,
} from './EcoDecorations';
import type { PlayerProgress } from '../utils/storage';
import { soundFx } from '../utils/sound';

const DAILY_ECO_HABITS = [
  {
    id: 'habit-tumbler',
    label: 'Carried a reusable drinking tumbler instead of buying bottled drinks',
  },
  {
    id: 'habit-organic',
    label: 'Separated wet food peels from dry paper and plastic bins',
  },
  {
    id: 'habit-rinse',
    label: 'Emptied and rinsed a bottle or jar before placing it in Recyclables',
  },
  {
    id: 'habit-bag',
    label: 'Brought a reusable cloth or woven bag for groceries or snacks',
  },
];

interface LearnPageProps {
  focusSection: 'top' | 'guide';
  progress: PlayerProgress;
  onUpdateSandboxScore: (count: number) => void;
  onToggleHabit: (habitId: string) => void;
  onStartGame: () => void;
  onOpenVolunteer: () => void;
}

export function LearnPage({
  focusSection,
  progress,
  onUpdateSandboxScore,
  onToggleHabit,
  onStartGame,
  onOpenVolunteer,
}: LearnPageProps) {
  const [selectedCategoryId, setSelectedCategoryId] = useState<WasteBinId>('organic');
  const [heroImgError, setHeroImgError] = useState(false);

  // Interactive "Which Bin?" Sandbox state
  const [itemIndex, setItemIndex] = useState(0);
  const [pickedBin, setPickedBin] = useState<WasteBinId | null>(null);
  const [solvedIds, setSolvedIds] = useState<string[]>([]);

  const guideRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (focusSection === 'guide' && guideRef.current) {
      guideRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [focusSection]);

  const activeCategory =
    WASTE_CATEGORIES.find((c) => c.id === selectedCategoryId) ?? WASTE_CATEGORIES[0];

  const currentItem = SANDBOX_ITEMS[itemIndex];
  const isCorrectPick = pickedBin !== null && pickedBin === currentItem.correctBin;
  const checkedCount = progress.checkedHabits.length;

  const handleBinPick = (binId: WasteBinId) => {
    setPickedBin(binId);
    if (binId === currentItem.correctBin) {
      soundFx.goodChoice(false);
      if (!solvedIds.includes(currentItem.id)) {
        const nextSolved = [...solvedIds, currentItem.id];
        setSolvedIds(nextSolved);
        onUpdateSandboxScore(nextSolved.length);
      }
    } else {
      soundFx.badChoice(false);
    }
  };

  const handleNextItem = () => {
    setPickedBin(null);
    setItemIndex((prev) => (prev + 1) % SANDBOX_ITEMS.length);
  };

  const handleResetSandbox = () => {
    setPickedBin(null);
    setSolvedIds([]);
    setItemIndex(0);
  };

  const handleHabitClick = (habitId: string) => {
    const alreadyChecked = progress.checkedHabits.includes(habitId);
    onToggleHabit(habitId);
    if (!alreadyChecked) {
      soundFx.goodChoice(false);
    } else {
      soundFx.step(false);
    }
  };

  const plantStageLabel =
    checkedCount === 0
      ? 'Planted Seed · Check a habit to water it!'
      : checkedCount === 1
        ? 'Tiny Sprout · Nice start!'
        : checkedCount === 2
          ? 'Leafy Stem · Growing strong!'
          : checkedCount === 3
            ? 'Sunny Bud · Almost in bloom!'
            : 'Full Sunflower · Eco Garden Thriving!';

  return (
    <div>
      {/* HERO SECTION: Lush Sunlit Pixel Meadow Sky with Clouds, Sun & Pixel Eco-Village */}
      <section className="relative bg-sunlit-meadow overflow-hidden pt-10 pb-12 lg:pt-14 lg:pb-14">
        {/* Decorative Pixel Sky Elements */}
        <PixelCloud size={84} className="hidden md:block absolute top-5 left-8 opacity-85" />
        <PixelCloud size={64} className="hidden lg:block absolute top-10 left-[44%] opacity-75" />
        <PixelSun size={64} className="hidden sm:block absolute top-4 right-8 opacity-90" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="eco-card p-6 sm:p-8 bg-[#FAFDF8]/95">
                <div className="flex items-center gap-3 mb-2">
                  <p className="font-pixel text-sm font-bold text-[#2E6744]">
                    Bin There, Done That · Eco Field Guide
                  </p>
                  <LeafSprigAccent className="w-16 h-6 hidden sm:block" />
                </div>

                <h1 className="font-pixel text-4xl sm:text-5xl font-bold tracking-tight text-[#1E3124] leading-[1.08] mb-4">
                  Sort Waste Wisely, Keep Indonesia Blooming
                </h1>
                <p className="text-sm sm:text-base text-[#2F4536] leading-relaxed mb-7">
                  Every banana peel composted, every bottle rinsed for a local Bank Sampah, and
                  every battery stored safely protects Indonesia’s rivers, forests, and community
                  gardens. Explore our pixel field guide and jump into our 32-bit eco adventure!
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={onStartGame}
                    className="pixel-btn inline-flex items-center gap-2 px-6 py-3 text-base font-bold text-white bg-[#3A7D54] hover:bg-[#2E6744] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Play Pixel Story Game</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={onOpenVolunteer}
                    className="pixel-btn inline-flex items-center gap-2 px-5 py-3 text-sm font-bold text-[#1E3124] bg-[#FEF8CF] hover:bg-[#F3D158] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Volunteer in Indonesia</span>
                  </button>
                </div>

                <div className="mt-6 pt-5 border-t-2 border-[#D7E9CF] flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-sm font-medium text-[#3A5241]">
                  <span>4 Eco Waste Streams</span>
                  <span aria-hidden="true">·</span>
                  <span>5-Chapter 32-Bit Story</span>
                  <span aria-hidden="true">·</span>
                  <span>11 Local Volunteer Groups</span>
                </div>
              </div>
            </div>

            {/* 32-Bit Pixelated Main Page Hero Artwork */}
            <div className="lg:col-span-6 flex flex-col">
              <div className="h-full min-h-[290px] sm:min-h-[370px] pixel-window bg-[#E2F1DB] overflow-hidden relative flex flex-col">
                <div className="bg-[#1E3124] text-[#FAFDF8] px-3.5 py-1.5 flex items-center justify-between text-xs font-pixel">
                  <span>Indonesian Eco-Village Park · 32-Bit Scene</span>
                  <span className="text-[#F4D35E]">Organic + Recyclable Bins</span>
                </div>
                <div className="relative flex-1">
                  {!heroImgError ? (
                    <PixelCanvasImage
                      src={HERO_ILLUSTRATION_URL}
                      alt="Pixelated 32-bit illustration of a sunny Indonesian eco-village park with green organic and yellow recyclable sorting bins, vegetable beds, and sunflowers"
                      pixelWidth={320}
                      onError={() => setHeroImgError(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#E2F1DB] via-[#FEF8CF] to-[#FFFFFF]">
                      <div className="flex items-end gap-3 mb-4">
                        <RakaSprite mood="happy" facing="right" size={84} />
                        <KikoSprite mood="happy" size={44} />
                      </div>
                      <p className="font-pixel text-lg font-bold text-[#1E3124]">
                        Bin There, Done That
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Indonesian Nature Impact Strip (Tactile Pixel Field Cards) */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {NATURE_IMPACT_CARDS.map((card, idx) => (
              <div
                key={card.id}
                className="eco-card overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div
                    className={`px-4 py-2 border-b-2 border-[#1E3124] flex items-center justify-between ${
                      idx % 2 === 0 ? 'bg-[#E2F1DB]' : 'bg-[#FEF8CF]'
                    }`}
                  >
                    <span className="font-pixel text-xs font-bold text-[#1E3124] tabular-nums">
                      {card.stat}
                    </span>
                    <PixelEcoMotif type={card.motif} size={24} />
                  </div>
                  <div className="p-4">
                    <h2 className="font-pixel text-lg font-bold text-[#1E3124] mb-1.5">
                      {card.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#3A5241] leading-relaxed">
                      {card.detail}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PixelGrassStrip />

      {/* SECTION 1: INTERACTIVE 4-BIN SORTING GUIDE */}
      <section id="sorting-guide" ref={guideRef} className="bg-sage-wash py-14 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div className="max-w-2xl">
              <p className="font-pixel text-sm font-bold text-[#2E6744] mb-1.5">
                01. Pilah Sampah Sorting Station
              </p>
              <h2 className="font-pixel text-3xl sm:text-4xl font-bold tracking-tight text-[#1E3124]">
                Meet the Four Everyday Eco Bins
              </h2>
              <p className="text-sm sm:text-base text-[#2F4536] mt-2">
                Click any pixel bin below to inspect what belongs inside, quick prep tips, and how
                sorting returns nutrients and materials back to nature.
              </p>
            </div>
          </div>

          {/* 4-Column Tactile Pixel Bin Selector Bar */}
          <div
            role="tablist"
            aria-label="Waste categories"
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6"
          >
            {WASTE_CATEGORIES.map((cat) => {
              const isSelected = cat.id === selectedCategoryId;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => setSelectedCategoryId(cat.id)}
                  className={`text-left p-4 border-[2.5px] border-[#1E3124] transition-all cursor-pointer flex items-center gap-3.5 ${
                    isSelected
                      ? 'bg-[#FEF8CF] shadow-[5px_5px_0_#1E3124] -translate-y-0.5'
                      : 'bg-[#FAFDF8] hover:bg-[#E2F1DB] shadow-[3px_3px_0_#B7D4AC]'
                  }`}
                >
                  <PixelBinSvg bin={cat.id} size={42} />
                  <div className="min-w-0">
                    <p className="font-pixel text-base font-bold text-[#1E3124] truncate">
                      {cat.name.split(' ')[0]}
                    </p>
                    <p className="text-xs text-[#3A5241] truncate">{cat.binLabel}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Category Field-Guide Panel */}
          <div className="eco-card overflow-hidden">
            <div className="bg-[#1E3124] text-[#FAFDF8] px-5 py-2.5 flex flex-wrap items-center justify-between gap-2 font-pixel text-xs sm:text-sm">
              <span>
                {activeCategory.binLabel} · {activeCategory.indonesianName}
              </span>
              <span className="text-[#F4D35E] tabular-nums">
                Breakdown: {activeCategory.decompositionTime}
              </span>
            </div>

            <div className="p-6 sm:p-8 bg-[#FAFDF8]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-4 mb-4">
                    <div
                      className={`p-3 border-2 border-[#1E3124] ${activeCategory.surfaceBg}`}
                    >
                      <PixelBinSvg bin={activeCategory.id} size={56} />
                    </div>
                    <div>
                      <h3 className="font-pixel text-2xl sm:text-3xl font-bold text-[#1E3124]">
                        {activeCategory.name}
                      </h3>
                      <p className="text-sm text-[#3A5241] mt-0.5">{activeCategory.tagline}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-6">
                    <div className={`p-4 border-2 border-[#1E3124] ${activeCategory.surfaceBg}`}>
                      <h4 className="font-pixel text-base font-bold text-[#1E3124] mb-2.5">
                        Common Everyday Items
                      </h4>
                      <ul className="space-y-2 text-sm text-[#2F4536]">
                        {activeCategory.examples.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="text-[#3A7D54] font-bold" aria-hidden="true">
                              ▶
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-4 border-2 border-[#1E3124] bg-[#FFFFFF]">
                      <h4 className="font-pixel text-base font-bold text-[#1E3124] mb-2.5">
                        Quick Prep Before Sorting
                      </h4>
                      <ul className="space-y-2 text-sm text-[#2F4536]">
                        {activeCategory.prepSteps.map((step) => (
                          <li key={step} className="flex items-start gap-2">
                            <span className="text-[#3A7D54] font-bold" aria-hidden="true">
                              ▶
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 eco-card-yellow p-6 flex flex-col justify-between">
                  <div className="space-y-5">
                    <div>
                      <div className="flex items-center gap-2 font-pixel text-xs font-bold text-[#7C5E10] mb-1">
                        <Clock className="w-3.5 h-3.5" />
                        <span>Natural Breakdown Time</span>
                      </div>
                      <p className="font-pixel tabular-nums text-xl font-bold text-[#1E3124]">
                        {activeCategory.decompositionTime}
                      </p>
                    </div>

                    <div className="pt-4 border-t-2 border-[#E5D488]">
                      <div className="flex items-center gap-2 font-pixel text-xs font-bold text-[#2E6744] mb-1">
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>What It Transforms Into</span>
                      </div>
                      <p className="text-sm text-[#1E3124] leading-relaxed">
                        {activeCategory.whatItBecomes}
                      </p>
                    </div>

                    <div className="pt-4 border-t-2 border-[#E5D488]">
                      <div className="flex items-center gap-2 font-pixel text-xs font-bold text-[#2E6744] mb-1">
                        <Leaf className="w-3.5 h-3.5" />
                        <span>Why Separating This Matters</span>
                      </div>
                      <p className="text-sm text-[#2F4536] leading-relaxed">
                        {activeCategory.whyItMatters}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BotanicalHillDivider topBg="#EFF8EA" bottomBg="#EDF7E7" />

      {/* SECTION 2: INTERACTIVE "WHICH BIN?" SANDBOX + DAILY ECO-HABIT BLOOMING GARDEN */}
      <section className="bg-meadow-pattern py-14 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="font-pixel text-sm font-bold text-[#2E6744] mb-1.5">
                02. Interactive Eco Practice
              </p>
              <h2 className="font-pixel text-3xl sm:text-4xl font-bold tracking-tight text-[#1E3124]">
                Sort Items &amp; Grow Your Pixel Garden
              </h2>
            </div>
            <div className="flex items-center gap-4 text-sm text-[#2F4536]">
              <span className="font-pixel tabular-nums font-bold">
                Sorted: {solvedIds.length} / {SANDBOX_ITEMS.length}
              </span>
              <button
                type="button"
                onClick={handleResetSandbox}
                className="inline-flex items-center gap-1.5 font-pixel text-sm font-bold text-[#2E6744] hover:text-[#1E3124] whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left: Pixel Item Pedestal & Bin Choices */}
            <div className="lg:col-span-7 eco-card overflow-hidden flex flex-col justify-between">
              <div className="bg-[#E2F1DB] border-b-2 border-[#1E3124] px-5 py-2.5 flex items-center justify-between text-xs font-pixel font-bold text-[#1E3124]">
                <span>Which Bin Does It Belong In?</span>
                <span className="tabular-nums">
                  Item {itemIndex + 1} / {SANDBOX_ITEMS.length}
                </span>
              </div>

              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  {/* Illustrated Pixel Item Pedestal */}
                  <div className="flex items-center gap-5 p-4 mb-6 bg-[#FEFBE6] border-2 border-[#1E3124]">
                    <div className="p-3 bg-white border-2 border-[#1E3124] shrink-0">
                      <PixelSandboxItemSvg itemId={currentItem.id} size={56} />
                    </div>
                    <div>
                      <p className="font-pixel text-xs font-bold text-[#7C5E10]">
                        {currentItem.indonesianHint}
                      </p>
                      <h3 className="font-pixel text-2xl sm:text-3xl font-bold text-[#1E3124]">
                        {currentItem.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#3A5241] mt-0.5">
                        Click the matching pixel bin below:
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {WASTE_CATEGORIES.map((cat) => {
                      const isPicked = pickedBin === cat.id;
                      const isRightAnswer = cat.id === currentItem.correctBin;
                      let btnStyle =
                        'bg-white hover:bg-[#E2F1DB] text-[#1E3124] shadow-[3px_3px_0_#C2DBB8]';

                      if (pickedBin !== null) {
                        if (isPicked && isRightAnswer) {
                          btnStyle =
                            'bg-[#E2F1DB] text-[#1E3124] shadow-[3px_3px_0_#3A7D54] ring-2 ring-[#3A7D54]';
                        } else if (isPicked && !isRightAnswer) {
                          btnStyle =
                            'bg-[#FEF3C7] text-[#1E3124] shadow-[3px_3px_0_#B45309] ring-2 ring-[#B45309]';
                        } else if (isRightAnswer) {
                          btnStyle = 'bg-[#E2F1DB] text-[#1E3124] shadow-[3px_3px_0_#3A7D54]';
                        }
                      }

                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => handleBinPick(cat.id)}
                          className={`flex items-center gap-3.5 px-4 py-3 border-2 border-[#1E3124] text-left transition-all cursor-pointer ${btnStyle}`}
                        >
                          <PixelBinSvg bin={cat.id} size={36} />
                          <div>
                            <p className="font-pixel text-sm font-bold">{cat.name}</p>
                            <p className="text-xs text-[#3A5241]">{cat.binLabel}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Instant Feedback Strip */}
                <div className="mt-6 pt-5 border-t-2 border-[#E2F1DB] min-h-[88px] flex flex-col justify-center">
                  {pickedBin === null ? (
                    <p className="text-sm text-[#3A5241]">
                      Select any pixel bin above to check your answer and see how long this item
                      takes to break down.
                    </p>
                  ) : (
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-start gap-3">
                        {isCorrectPick ? (
                          <CheckCircle2 className="w-5 h-5 text-[#3A7D54] shrink-0 mt-0.5" />
                        ) : (
                          <AlertCircle className="w-5 h-5 text-[#B45309] shrink-0 mt-0.5" />
                        )}
                        <div>
                          <p className="font-pixel text-sm font-bold text-[#1E3124]">
                            {isCorrectPick
                              ? 'Great sort! Right bin!'
                              : `Actually belongs in ${
                                  WASTE_CATEGORIES.find((c) => c.id === currentItem.correctBin)
                                    ?.name
                                }`}
                          </p>
                          <p className="text-xs sm:text-sm text-[#2F4536] mt-0.5">
                            {currentItem.tip}{' '}
                            <span className="font-pixel tabular-nums font-bold text-[#1E3124]">
                              ({currentItem.decomposeNote})
                            </span>
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={handleNextItem}
                        className="pixel-btn px-4 py-2 text-sm font-bold text-[#1E3124] bg-[#F3D158] hover:bg-[#E8C13E] whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Next Item ▶
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right: Interactive Daily Eco-Habit Blooming Pixel Garden */}
            <div className="lg:col-span-5 eco-card-yellow overflow-hidden flex flex-col justify-between">
              <div className="bg-[#F3D158] border-b-2 border-[#1E3124] px-5 py-2.5 flex items-center justify-between text-xs font-pixel font-bold text-[#1E3124]">
                <span>Daily Eco-Habit Garden</span>
                <span className="tabular-nums">{checkedCount} / 4 Bloomed</span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-4 p-4 mb-5 bg-[#FAFDF8] border-2 border-[#1E3124]">
                    <div className="shrink-0 p-2 bg-[#E2F1DB] border-2 border-[#1E3124]">
                      <PixelGrowingPlant stage={checkedCount} />
                    </div>
                    <div>
                      <p className="font-pixel text-base font-bold text-[#1E3124]">
                        Water Your Pixel Sunflower!
                      </p>
                      <p className="text-xs sm:text-sm text-[#2E6744] font-semibold mt-1">
                        {plantStageLabel}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2.5 mb-6">
                    {DAILY_ECO_HABITS.map((habit) => {
                      const isChecked = progress.checkedHabits.includes(habit.id);
                      return (
                        <button
                          key={habit.id}
                          type="button"
                          onClick={() => handleHabitClick(habit.id)}
                          className={`w-full text-left p-3 border-2 border-[#1E3124] transition-colors flex items-start gap-2.5 cursor-pointer ${
                            isChecked
                              ? 'bg-[#E2F1DB] text-[#1E3124]'
                              : 'bg-white hover:bg-[#FAFDF8] text-[#2F4536]'
                          }`}
                        >
                          {isChecked ? (
                            <CheckSquare className="w-4 h-4 text-[#3A7D54] shrink-0 mt-0.5" />
                          ) : (
                            <Square className="w-4 h-4 text-[#435B4A] shrink-0 mt-0.5" />
                          )}
                          <span className={`text-xs sm:text-sm ${isChecked ? 'font-semibold' : ''}`}>
                            {habit.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onStartGame}
                  className="pixel-btn w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-base font-bold text-white bg-[#3A7D54] hover:bg-[#2E6744] cursor-pointer"
                >
                  <span>Play 32-Bit Story Game</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* SECTION 3: BANK SAMPAH + PIXEL BADGE TROPHY SHELF */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 eco-card overflow-hidden">
              <div className="bg-[#E2F1DB] border-b-2 border-[#1E3124] px-5 py-2.5 flex items-center justify-between">
                <span className="font-pixel text-xs font-bold text-[#1E3124]">
                  03. Community Circular Economy
                </span>
                <PixelEcoMotif type="tree" size={24} />
              </div>

              <div className="p-6 sm:p-8">
                <h2 className="font-pixel text-2xl sm:text-3xl font-bold text-[#1E3124] mb-6">
                  How Indonesia’s Bank Sampah Works
                </h2>

                <div className="space-y-5">
                  {BANK_SAMPAH_STEPS.map((item, idx) => (
                    <div
                      key={item.step}
                      className={`p-4 border-2 border-[#1E3124] ${
                        idx === 1 ? 'bg-[#FEFBE6]' : 'bg-[#FAFDF8]'
                      }`}
                    >
                      <h3 className="font-pixel text-base font-bold text-[#1E3124] mb-1">
                        {item.step}
                      </h3>
                      <p className="text-sm text-[#3A5241] leading-relaxed">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 eco-card-sage overflow-hidden">
              <div className="bg-[#1E3124] text-[#FAFDF8] px-5 py-2.5 flex items-center justify-between font-pixel text-xs">
                <span>Your Storymode Trophy Shelf</span>
                <span className="tabular-nums text-[#F4D35E]">Best: {progress.bestScore} / 5</span>
              </div>

              <div className="p-6 sm:p-7">
                <div className="flex items-end justify-center gap-5 py-4 px-4 mb-5 bg-[#FAFDF8] border-2 border-[#1E3124]">
                  <RakaSprite mood="happy" facing="right" size={68} />
                  <KikoSprite mood="happy" size={38} />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white border-2 border-[#1E3124] p-4 flex flex-col items-center text-center shadow-[3px_3px_0_#B7D4AC]">
                    <EcoGuardianBadgeSvg
                      size={78}
                      unlocked={Boolean(progress.unlockedBadges.eco_guardian)}
                    />
                    <p className="font-pixel text-sm font-bold text-[#1E3124] mt-3">Eco Guardian</p>
                    <p className="text-xs text-[#3A5241] mt-0.5">
                      {progress.unlockedBadges.eco_guardian
                        ? `Unlocked ${progress.unlockedBadges.eco_guardian}`
                        : 'Score 4–5 smart choices'}
                    </p>
                  </div>

                  <div className="bg-[#FEFBE6] border-2 border-[#1E3124] p-4 flex flex-col items-center text-center shadow-[3px_3px_0_#E5D488]">
                    <CautionaryBadgeSvg
                      size={78}
                      unlocked={Boolean(progress.unlockedBadges.cautionary_callout)}
                    />
                    <p className="font-pixel text-sm font-bold text-[#1E3124] mt-3">Wake-Up Call</p>
                    <p className="text-xs text-[#3A5241] mt-0.5">
                      {progress.unlockedBadges.cautionary_callout
                        ? `Unlocked ${progress.unlockedBadges.cautionary_callout}`
                        : 'Cautionary ending'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
