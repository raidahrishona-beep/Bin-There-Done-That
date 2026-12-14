import { useState } from 'react';
import { Navbar, type ActivePage } from './components/Navbar';
import { LearnPage } from './components/LearnPage';
import { StoryGamePage } from './components/StoryGamePage';
import { VolunteerPage } from './components/VolunteerPage';
import { PixelGrassStrip, PixelEcoMotif } from './components/EcoDecorations';
import {
  loadProgress,
  saveRunOutcome,
  saveSandboxScore,
  toggleDailyHabit,
  type BadgeId,
  type PlayerProgress,
} from './utils/storage';

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>('learn');
  const [progress, setProgress] = useState<PlayerProgress>(() => loadProgress());

  const handleNavigate = (page: ActivePage) => {
    setActivePage(page);
    if (page !== 'guide') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleCompleteRun = (score: number, badge: BadgeId) => {
    const updated = saveRunOutcome(score, badge);
    setProgress(updated);
  };

  const handleUpdateSandboxScore = (correctCount: number) => {
    const updated = saveSandboxScore(correctCount);
    setProgress(updated);
  };

  const handleToggleHabit = (habitId: string) => {
    const updated = toggleDailyHabit(habitId);
    setProgress(updated);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#EEF7E9] text-[#1E3124]">
      <Navbar activePage={activePage} onNavigate={handleNavigate} />

      <main className="flex-1">
        {(activePage === 'learn' || activePage === 'guide') && (
          <LearnPage
            focusSection={activePage === 'guide' ? 'guide' : 'top'}
            progress={progress}
            onUpdateSandboxScore={handleUpdateSandboxScore}
            onToggleHabit={handleToggleHabit}
            onStartGame={() => handleNavigate('game')}
            onOpenVolunteer={() => handleNavigate('volunteer')}
          />
        )}

        {activePage === 'game' && (
          <StoryGamePage
            progress={progress}
            onCompleteRun={handleCompleteRun}
            onOpenVolunteer={() => handleNavigate('volunteer')}
            onOpenGuide={() => handleNavigate('guide')}
          />
        )}

        {activePage === 'volunteer' && <VolunteerPage />}
      </main>

      <PixelGrassStrip />

      <footer className="bg-[#E2F1DB] py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-[#2F4536]">
          <div className="flex items-center gap-3">
            <PixelEcoMotif type="sunflower" size={30} />
            <div>
              <span className="font-pixel text-base font-bold text-[#1E3124]">
                Bin There, Done That
              </span>
              <span className="mx-2" aria-hidden="true">
                ·
              </span>
              <span>Smart Waste Sorting &amp; 32-Bit Eco Education for Indonesia</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 font-pixel font-semibold">
            <button
              type="button"
              onClick={() => handleNavigate('learn')}
              className="hover:text-[#1E3124] transition-colors cursor-pointer"
            >
              Learn
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('guide')}
              className="hover:text-[#1E3124] transition-colors cursor-pointer"
            >
              Sorting Guide
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('game')}
              className="hover:text-[#1E3124] transition-colors cursor-pointer"
            >
              Story Game
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('volunteer')}
              className="hover:text-[#1E3124] transition-colors cursor-pointer"
            >
              Volunteer
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
