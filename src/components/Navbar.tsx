import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export type ActivePage = 'learn' | 'guide' | 'game' | 'volunteer';

interface NavbarProps {
  activePage: ActivePage;
  onNavigate: (page: ActivePage) => void;
}

export function Navbar({ activePage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { id: ActivePage; label: string }[] = [
    { id: 'learn', label: 'Learn' },
    { id: 'guide', label: 'Sorting Guide' },
    { id: 'game', label: 'Story Game' },
    { id: 'volunteer', label: 'Volunteer' },
  ];

  const handleSelect = (page: ActivePage) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAFDF8]/96 backdrop-blur-sm border-b-[3px] border-[#1E3124]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('learn')}
          className="font-pixel text-xl sm:text-2xl font-bold tracking-tight text-[#1E3124] hover:text-[#3A7D54] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Bin There, Done That
        </button>

        {/* Zone 2: 4 Clean Single-Line Nav Links */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-7 font-pixel">
          {navItems.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`relative py-1 text-base font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'text-[#1E3124]'
                    : 'text-[#3A5241] hover:text-[#1E3124]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-0.5 h-[3px] bg-[#3A7D54]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('game')}
            className="pixel-btn px-4 py-1.5 text-sm font-bold text-white bg-[#3A7D54] hover:bg-[#2E6744] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Play Story
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden p-2 border-2 border-[#1E3124] bg-[#E6F3E0] text-[#1E3124] hover:bg-[#FEF8CF] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden bg-[#FAFDF8] border-b-[3px] border-[#1E3124] px-4 py-3 flex flex-col gap-1 font-pixel"
        >
          {navItems.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`text-left px-3 py-2.5 text-base font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#E6F3E0] border-2 border-[#1E3124] text-[#1E3124]'
                    : 'text-[#3A5241] hover:bg-[#EEF7E9]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
