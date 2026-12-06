interface ProgressIndicatorProps {
  currentIndex: number;
  totalSlides: number;
  onSelectSlide: (index: number) => void;
  slideTitles: string[];
}

export function ProgressIndicator({
  currentIndex,
  totalSlides,
  onSelectSlide,
  slideTitles,
}: ProgressIndicatorProps) {
  const progressPercent = ((currentIndex + 1) / totalSlides) * 100;

  return (
    <div className="w-full bg-[#080D19]">
      <div className="relative h-1 w-full bg-slate-800/80 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-[#3B82F6] to-[#22D3EE] transition-all duration-300 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
      <div className="hidden md:flex items-center gap-1 px-6 py-1.5 bg-[#080D19]/90 border-b border-slate-800/60">
        {slideTitles.map((title, idx) => {
          const isActive = idx === currentIndex;
          const isVisited = idx < currentIndex;
          return (
            <button
              key={title + idx}
              type="button"
              onClick={() => onSelectSlide(idx)}
              title={title}
              aria-label={`Buka ${title}`}
              className={`h-1.5 flex-1 rounded-full transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] ${
                isActive
                  ? 'bg-[#22D3EE]'
                  : isVisited
                    ? 'bg-[#3B82F6]/65 hover:bg-[#3B82F6]'
                    : 'bg-slate-800 hover:bg-slate-700'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
