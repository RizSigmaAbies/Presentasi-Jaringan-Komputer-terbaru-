import { X } from 'lucide-react';
import { SlideMeta } from '../data/presentationData';

interface SlideOverviewDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  slides: SlideMeta[];
  currentIndex: number;
  onSelectSlide: (index: number) => void;
}

export function SlideOverviewDrawer({
  isOpen,
  onClose,
  slides,
  currentIndex,
  onSelectSlide,
}: SlideOverviewDrawerProps) {
  if (!isOpen) return null;

  const sections = Array.from(new Set(slides.map((s) => s.section)));

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Daftar Materi Presentasi"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <aside className="relative z-10 w-full max-w-md h-full bg-[#101A2B] border-l border-slate-800 flex flex-col shadow-2xl">
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-800">
          <div>
            <h2 className="text-lg font-semibold text-[#F8FAFC]">Daftar Materi</h2>
            <p className="text-xs text-[#94A3B8] mt-0.5">
              Pilih slide untuk melompat langsung ke topik tertentu
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup daftar materi"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#162338] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {sections.map((section) => {
            const sectionSlides = slides
              .map((slide, idx) => ({ slide, idx }))
              .filter((item) => item.slide.section === section);

            return (
              <div key={section} className="space-y-2">
                <h3 className="text-xs font-medium text-[#22D3EE] tracking-wide">
                  {section}
                </h3>
                <div className="space-y-1.5">
                  {sectionSlides.map(({ slide, idx }) => {
                    const isActive = idx === currentIndex;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        onClick={() => {
                          onSelectSlide(idx);
                          onClose();
                        }}
                        className={`w-full text-left px-4 py-3 rounded-xl border transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                          isActive
                            ? 'bg-[#3B82F6]/15 border-[#3B82F6] text-[#F8FAFC]'
                            : 'bg-[#162338]/60 border-slate-800/80 text-[#94A3B8] hover:bg-[#162338] hover:text-[#F8FAFC]'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-mono text-slate-400 tabular-nums">
                            {slide.slideLabel}
                          </div>
                          <div className="text-sm font-medium text-[#F8FAFC] truncate mt-0.5">
                            {slide.shortTitle}
                          </div>
                        </div>
                        {isActive && (
                          <span className="text-xs font-medium text-[#22D3EE] shrink-0">
                            Aktif
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </aside>
    </div>
  );
}
