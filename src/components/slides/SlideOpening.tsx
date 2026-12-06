import { ArrowRight, KeyRound, Lock, ShieldCheck } from 'lucide-react';

interface SlideOpeningProps {
  onStart: () => void;
}

export function SlideOpening({ onStart }: SlideOpeningProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
      {/* Left Content Column */}
      <div className="lg:col-span-7 space-y-6">
        <div className="flex flex-wrap items-center gap-2 text-sm text-[#22D3EE] font-medium">
          <span>Mata Kuliah: Jaringan Komputer</span>
          <span className="text-slate-600" aria-hidden="true">·</span>
          <span>Semester 1</span>
          <span className="text-slate-600" aria-hidden="true">·</span>
          <span>Kelompok 1</span>
        </div>

        <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight leading-[1.12] text-[#F8FAFC]">
          Konsep Kunci Privat dan Algoritma AES
        </h1>

        <p className="text-lg sm:text-xl text-[#94A3B8] leading-relaxed max-w-2xl">
          Memahami Fondasi Keamanan Data dalam Jaringan Komputer
        </p>

        <div className="pt-2 flex flex-wrap items-center gap-6">
          <button
            type="button"
            onClick={onStart}
            className="inline-flex items-center gap-3 px-6 py-3.5 rounded-xl bg-[#3B82F6] hover:bg-[#2563EB] text-white font-semibold text-base transition-all shadow-lg shadow-[#3B82F6]/20 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
          >
            <span>Mulai Presentasi</span>
            <ArrowRight className="w-5 h-5" />
          </button>

          <div className="text-sm text-[#94A3B8] tabular-nums">
            Estimasi durasi: 15–20 menit · 3 Sesi Interaktif
          </div>
        </div>
      </div>

      {/* Right Visual Column: Glowing Digital Padlock + Network Flow SVG */}
      <div className="lg:col-span-5 flex items-center justify-center">
        <div className="relative w-full max-w-[440px] aspect-square rounded-2xl bg-[#101A2B] border border-slate-800/90 p-6 flex items-center justify-center overflow-hidden">
          {/* Geometric circuit SVG backdrop */}
          <svg
            viewBox="0 0 400 400"
            className="w-full h-full"
            role="img"
            aria-label="Ilustrasi digital gembok keamanan data dan jaringan komputer"
          >
            <defs>
              <radialGradient id="padlockGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.28" />
                <stop offset="60%" stopColor="#22D3EE" stopOpacity="0.08" />
                <stop offset="100%" stopColor="#080D19" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="circuitLine" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.8" />
              </linearGradient>
            </defs>

            {/* Ambient radial glow */}
            <circle cx="200" cy="200" r="175" fill="url(#padlockGlow)" />

            {/* Concentric geometric rings */}
            <circle
              cx="200"
              cy="200"
              r="148"
              fill="none"
              stroke="#1E293B"
              strokeWidth="1"
              strokeDasharray="6 6"
            />
            <circle
              cx="200"
              cy="200"
              r="112"
              fill="none"
              stroke="#3B82F6"
              strokeOpacity="0.3"
              strokeWidth="1.5"
            />

            {/* Network trace lines */}
            <path
              d="M 40 120 H 105 L 135 150 M 360 120 H 295 L 265 150 M 40 280 H 105 L 135 250 M 360 280 H 295 L 265 250"
              fill="none"
              stroke="url(#circuitLine)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M 200 32 V 88 M 200 312 V 368"
              fill="none"
              stroke="#22D3EE"
              strokeOpacity="0.45"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />

            {/* Network nodes */}
            {[
              [40, 120],
              [360, 120],
              [40, 280],
              [360, 280],
              [200, 32],
              [200, 368],
            ].map(([cx, cy], idx) => (
              <g key={idx}>
                <circle cx={cx} cy={cy} r="6" fill="#101A2B" stroke="#22D3EE" strokeWidth="2" />
                <circle cx={cx} cy={cy} r="2.2" fill="#22D3EE" />
              </g>
            ))}

            {/* Encrypted hex stream hints */}
            <text
              x="44"
              y="108"
              fill="#64748B"
              fontSize="10"
              fontFamily="JetBrains Mono, monospace"
            >
              0x4A 0x7F
            </text>
            <text
              x="298"
              y="108"
              fill="#64748B"
              fontSize="10"
              fontFamily="JetBrains Mono, monospace"
            >
              128-BIT
            </text>
            <text
              x="44"
              y="302"
              fill="#64748B"
              fontSize="10"
              fontFamily="JetBrains Mono, monospace"
            >
              AES-GCM
            </text>
            <text
              x="295"
              y="302"
              fill="#64748B"
              fontSize="10"
              fontFamily="JetBrains Mono, monospace"
            >
              CIPHER
            </text>

            {/* Central Padlock Architecture */}
            <rect
              x="148"
              y="174"
              width="104"
              height="84"
              rx="14"
              fill="#162338"
              stroke="#3B82F6"
              strokeWidth="2.5"
            />
            <path
              d="M 168 174 V 146 C 168 126 182 114 200 114 C 218 114 232 126 232 146 V 174"
              fill="none"
              stroke="#22D3EE"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <circle cx="200" cy="212" r="10" fill="#22D3EE" />
            <rect x="197" y="218" width="6" height="16" rx="3" fill="#22D3EE" />
          </svg>

          {/* Subtle legend row at bottom of graphic */}
          <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs text-[#94A3B8] border-t border-slate-800/80 pt-3">
            <span className="inline-flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-[#22D3EE]" />
              Enkripsi Simetris
            </span>
            <span className="inline-flex items-center gap-1.5">
              <KeyRound className="w-3.5 h-3.5 text-[#3B82F6]" />
              Secret Key
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#22D3EE]" />
              Standar AES
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
