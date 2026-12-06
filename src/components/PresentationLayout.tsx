import { LayoutGrid } from 'lucide-react';
import { ReactNode } from 'react';
import { SlideMeta } from '../data/presentationData';
import { NavigationControls } from './NavigationControls';
import { ProgressIndicator } from './ProgressIndicator';

interface PresentationLayoutProps {
  slides: SlideMeta[];
  currentIndex: number;
  onSelectSlide: (index: number) => void;
  onPrev: () => void;
  onNext: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onOpenOverview: () => void;
  children: ReactNode;
}

export function PresentationLayout({
  slides,
  currentIndex,
  onSelectSlide,
  onPrev,
  onNext,
  isFullscreen,
  onToggleFullscreen,
  onOpenOverview,
  children,
}: PresentationLayoutProps) {
  const currentSlide = slides[currentIndex];

  // Quick section jump targets for clean top navigation
  const quickSections = [
    { label: 'Pengantar', index: 0 },
    { label: 'Kriptografi Dasar', index: 2 },
    { label: 'Kuis', index: 6 },
    { label: 'Algoritma AES', index: 7 },
    { label: 'Penerapan', index: 11 },
  ];

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#080D19] bg-tech-grid text-[#F8FAFC] flex flex-col">
      {/* Ambient architectural lighting (restrained, dark editorial navy) */}
      <div
        className="pointer-events-none absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full bg-[#3B82F6]/10 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-48 -right-40 w-[520px] h-[520px] rounded-full bg-[#22D3EE]/8 blur-[130px]"
        aria-hidden="true"
      />

      {/* Top Navigation Bar: strict 3-zone editorial header */}
      <header className="relative z-20 flex items-center justify-between gap-8 px-6 py-3.5 bg-[#080D19]/90 border-b border-slate-800/80 backdrop-blur-md">
        <button
          type="button"
          onClick={() => onSelectSlide(0)}
          className="font-display text-base font-semibold tracking-tight text-[#F8FAFC] hover:text-[#22D3EE] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Kunci Privat &amp; AES
        </button>

        <nav
          aria-label="Navigasi bagian materi"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#94A3B8]"
        >
          {quickSections.map((item, idx) => {
            const nextSectionIndex = quickSections[idx + 1]?.index ?? slides.length;
            const isSectionActive =
              currentIndex >= item.index && currentIndex < nextSectionIndex;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => onSelectSlide(item.index)}
                className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer pb-0.5 border-b ${
                  isSectionActive
                    ? 'text-[#F8FAFC] border-[#22D3EE]'
                    : 'text-[#94A3B8] border-transparent hover:text-[#F8FAFC]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenOverview}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium bg-[#162338] text-[#F8FAFC] border border-slate-700/80 hover:border-[#3B82F6] hover:bg-[#1E2E48] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
          >
            <LayoutGrid className="w-3.5 h-3.5 text-[#22D3EE]" />
            <span>Daftar Materi</span>
          </button>
        </div>
      </header>

      <ProgressIndicator
        currentIndex={currentIndex}
        totalSlides={slides.length}
        onSelectSlide={onSelectSlide}
        slideTitles={slides.map((s) => `${s.slideLabel}: ${s.shortTitle}`)}
      />

      {/* Main Slide Viewport */}
      <main className="relative z-10 flex-1 flex flex-col min-h-0">
        {children}
      </main>

      {/* Bottom Controls */}
      <footer className="relative z-20">
        <NavigationControls
          currentIndex={currentIndex}
          totalSlides={slides.length}
          currentLabel={currentSlide.slideLabel}
          onPrev={onPrev}
          onNext={onNext}
          isFullscreen={isFullscreen}
          onToggleFullscreen={onToggleFullscreen}
        />
      </footer>
    </div>
  );
}
