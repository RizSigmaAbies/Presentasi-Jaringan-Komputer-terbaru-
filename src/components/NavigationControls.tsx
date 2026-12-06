import { ChevronLeft, ChevronRight, Maximize2, Minimize2 } from 'lucide-react';

interface NavigationControlsProps {
  currentIndex: number;
  totalSlides: number;
  currentLabel: string;
  onPrev: () => void;
  onNext: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

export function NavigationControls({
  currentIndex,
  totalSlides,
  currentLabel,
  onPrev,
  onNext,
  isFullscreen,
  onToggleFullscreen,
}: NavigationControlsProps) {
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === totalSlides - 1;

  return (
    <div className="flex items-center justify-between gap-4 px-6 py-3.5 bg-[#080D19]/95 border-t border-slate-800/80 backdrop-blur-md">
      <div className="flex items-center gap-3 min-w-0">
        <span className="font-mono text-xs text-[#22D3EE] tabular-nums whitespace-nowrap shrink-0">
          {currentLabel}
        </span>
        <span className="text-slate-600 hidden sm:inline" aria-hidden="true">
          ·
        </span>
        <span className="text-xs text-[#94A3B8] tabular-nums whitespace-nowrap shrink-0 hidden sm:inline">
          Halaman {currentIndex + 1} dari {totalSlides}
        </span>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <span className="hidden lg:inline-block text-xs text-slate-500 mr-3 whitespace-nowrap">
          Gunakan tombol panah ← / → pada keyboard
        </span>

        <button
          type="button"
          onClick={onPrev}
          disabled={isFirst}
          aria-label="Slide sebelumnya"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium border border-slate-700/80 bg-[#101A2B] text-[#F8FAFC] hover:bg-[#162338] hover:border-slate-600 disabled:opacity-35 disabled:pointer-events-none transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
        >
          <ChevronLeft className="w-4 h-4" />
          <span className="hidden sm:inline">Sebelumnya</span>
        </button>

        <button
          type="button"
          onClick={onNext}
          disabled={isLast}
          aria-label="Slide berikutnya"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium bg-[#3B82F6] text-white hover:bg-[#2563EB] disabled:opacity-35 disabled:pointer-events-none transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
        >
          <span className="hidden sm:inline">Berikutnya</span>
          <ChevronRight className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={onToggleFullscreen}
          aria-label={isFullscreen ? 'Keluar dari layar penuh' : 'Mode layar penuh'}
          title={isFullscreen ? 'Keluar Layar Penuh (F)' : 'Layar Penuh (F)'}
          className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-700/80 bg-[#101A2B] text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#162338] transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
        >
          {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
}
