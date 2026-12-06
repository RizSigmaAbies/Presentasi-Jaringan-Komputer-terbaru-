import { RotateCcw } from 'lucide-react';

interface SlideThankYouProps {
  onRestart: () => void;
}

export function SlideThankYou({ onRestart }: SlideThankYouProps) {
  return (
    <div className="relative rounded-3xl bg-[#101A2B] border border-slate-800 p-8 sm:p-14 overflow-hidden text-center flex flex-col items-center justify-center min-h-[420px]">
      {/* Subtle Digital Network & Padlock Backdrop */}
      <svg
        viewBox="0 0 800 400"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-20"
        aria-hidden="true"
      >
        <path
          d="M 60 80 L 220 150 L 400 90 L 580 150 L 740 80 M 80 320 L 240 250 L 400 310 L 560 250 L 720 320"
          fill="none"
          stroke="#3B82F6"
          strokeWidth="1.5"
        />
        <circle cx="400" cy="200" r="130" fill="none" stroke="#22D3EE" strokeDasharray="6 6" />
        <rect x="366" y="185" width="68" height="54" rx="10" fill="none" stroke="#22D3EE" strokeWidth="2" />
        <path
          d="M 380 185 V 168 C 380 155 389 148 400 148 C 411 148 420 155 420 168 V 185"
          fill="none"
          stroke="#3B82F6"
          strokeWidth="3"
        />
      </svg>

      <div className="relative z-10 space-y-5 max-w-xl mx-auto">
        <p className="text-sm font-medium text-[#22D3EE]">
          Jaringan Komputer · Semester 1 · Kelompok 1
        </p>

        <h2 className="font-display text-4xl sm:text-6xl font-bold text-[#F8FAFC] tracking-tight">
          Terima Kasih
        </h2>

        <p className="text-lg sm:text-xl font-medium text-[#94A3B8]">
          Questions &amp; Discussion
        </p>

        <p className="text-base text-[#F8FAFC]/90 pt-2">
          Apakah ada yang ingin ditanyakan?
        </p>

        <div className="pt-4">
          <button
            type="button"
            onClick={onRestart}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#162338] hover:bg-[#1E2E48] border border-slate-700 text-sm font-medium text-[#F8FAFC] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4 text-[#22D3EE]" />
            <span>Kembali ke Slide Awal</span>
          </button>
        </div>
      </div>
    </div>
  );
}
