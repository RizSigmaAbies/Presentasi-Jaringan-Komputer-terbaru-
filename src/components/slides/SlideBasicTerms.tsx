import { ArrowRight, KeyRound, Lock, Play, RotateCcw, Unlock } from 'lucide-react';
import { useState } from 'react';

const FLOW_STEPS = [
  {
    id: 0,
    title: 'Plaintext',
    subtitle: 'Pesan Asli Terbaca',
    description: 'Data awal yang masih bisa dibaca langsung oleh manusia.',
  },
  {
    id: 1,
    title: 'Encryption + Key',
    subtitle: 'Proses Pengacakan',
    description: 'Plaintext diolah menggunakan algoritma dan kunci rahasia.',
  },
  {
    id: 2,
    title: 'Ciphertext',
    subtitle: 'Pesan Terenkripsi',
    description: 'Hasil acak yang aman dikirim dan tidak dapat dipahami pihak luar.',
  },
  {
    id: 3,
    title: 'Decryption + Key',
    subtitle: 'Proses Pemulihan',
    description: 'Ciphertext dikembalikan memakai algoritma dan kunci yang sesuai.',
  },
  {
    id: 4,
    title: 'Plaintext',
    subtitle: 'Pesan Kembali Utuh',
    description: 'Penerima membaca kembali pesan asli secara sempurna.',
  },
];

function simplePreviewCipher(text: string): string {
  const hexChars = text
    .split('')
    .slice(0, 8)
    .map((ch) => {
      const code = (ch.charCodeAt(0) ^ 0x5a).toString(16).toUpperCase().padStart(2, '0');
      return code;
    });
  return hexChars.join(' ');
}

export function SlideBasicTerms() {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [sampleMessage, setSampleMessage] = useState<string>('HALO JARKOM');

  const ciphertextPreview = simplePreviewCipher(sampleMessage || 'DATA');

  const handleAdvance = () => {
    setActiveStep((prev) => (prev + 1) % FLOW_STEPS.length);
  };

  return (
    <div className="space-y-7">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-sm font-medium text-[#22D3EE]">Kriptografi Dasar · Konsep Kunci</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F8FAFC] tracking-tight">
            Mengenal Istilah Dasar Kriptografi
          </h2>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleAdvance}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#3B82F6] hover:bg-[#2563EB] text-white text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
          >
            <Play className="w-4 h-4" />
            <span>Simulasikan Langkah Berikutnya</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveStep(0)}
            aria-label="Reset simulasi alur"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-700 bg-[#101A2B] text-[#94A3B8] hover:text-[#F8FAFC] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Interactive Flow Diagram */}
      <div className="rounded-2xl bg-[#101A2B] border border-slate-800 p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
          <div className="flex items-center gap-3">
            <label htmlFor="plaintext-input" className="text-sm text-[#94A3B8] whitespace-nowrap">
              Contoh Plaintext:
            </label>
            <input
              id="plaintext-input"
              type="text"
              maxLength={16}
              value={sampleMessage}
              onChange={(e) => setSampleMessage(e.target.value.toUpperCase())}
              className="px-3 py-1.5 rounded-lg bg-[#080D19] border border-slate-700 text-sm font-mono text-[#F8FAFC] focus:outline-none focus:border-[#22D3EE] w-44"
            />
          </div>
          <p className="text-xs text-[#94A3B8]">
            Klik tiap tahap pada diagram di bawah untuk melihat transformasi data.
          </p>
        </div>

        {/* 5-Stage Horizontal Flow */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-3 items-stretch">
          {FLOW_STEPS.map((step, index) => {
            const isActive = activeStep === index;
            const isPast = index < activeStep;
            return (
              <div key={step.id} className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveStep(index)}
                  className={`w-full h-full text-left rounded-xl p-4 border transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                    isActive
                      ? 'bg-[#162338] border-[#22D3EE] shadow-lg shadow-[#22D3EE]/10'
                      : isPast
                        ? 'bg-[#162338]/55 border-[#3B82F6]/45'
                        : 'bg-[#080D19]/70 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-[#22D3EE] tabular-nums">
                      0{index + 1}
                    </span>
                    {index === 1 && <Lock className="w-4 h-4 text-[#3B82F6]" />}
                    {index === 2 && <KeyRound className="w-4 h-4 text-[#22D3EE]" />}
                    {index === 3 && <Unlock className="w-4 h-4 text-[#3B82F6]" />}
                  </div>

                  <div>
                    <div className="font-display text-base font-semibold text-[#F8FAFC]">
                      {step.title}
                    </div>
                    <div className="text-xs text-[#94A3B8] mt-0.5">{step.subtitle}</div>
                  </div>

                  <div className="font-mono text-xs px-2.5 py-1.5 rounded bg-[#080D19] border border-slate-800 text-[#F8FAFC] truncate">
                    {index === 0 || index === 4
                      ? sampleMessage || 'HALO JARKOM'
                      : index === 2
                        ? ciphertextPreview
                        : index === 1
                          ? 'Proses + Secret Key'
                          : 'Invers + Secret Key'}
                  </div>
                </button>

                {index < FLOW_STEPS.length - 1 && (
                  <ArrowRight
                    className={`hidden lg:block w-4 h-4 shrink-0 ${
                      isPast ? 'text-[#22D3EE]' : 'text-slate-600'
                    }`}
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Active Step Annotation */}
        <div className="flex items-center justify-between gap-4 pt-1 text-sm text-[#F8FAFC] bg-[#162338]/50 border border-slate-800/80 rounded-xl px-4 py-3">
          <span>
            <strong className="text-[#22D3EE]">{FLOW_STEPS[activeStep].title}:</strong>{' '}
            {FLOW_STEPS[activeStep].description}
          </span>
        </div>
      </div>

      {/* 4 Core Term Definitions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl bg-[#101A2B] border border-slate-800/90 p-5 space-y-2">
          <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">Plaintext</h3>
          <p className="text-sm text-[#94A3B8] leading-relaxed">
            Data atau pesan asli yang masih bisa dibaca dan dipahami secara langsung oleh manusia.
          </p>
        </div>
        <div className="rounded-xl bg-[#101A2B] border border-slate-800/90 p-5 space-y-2">
          <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">Encryption</h3>
          <p className="text-sm text-[#94A3B8] leading-relaxed">
            Proses mengubah plaintext menjadi ciphertext menggunakan algoritma dan kunci tertentu.
          </p>
        </div>
        <div className="rounded-xl bg-[#101A2B] border border-slate-800/90 p-5 space-y-2">
          <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">Ciphertext</h3>
          <p className="text-sm text-[#94A3B8] leading-relaxed">
            Hasil enkripsi yang tidak dapat dipahami langsung tanpa proses dekripsi yang sesuai.
          </p>
        </div>
        <div className="rounded-xl bg-[#101A2B] border border-slate-800/90 p-5 space-y-2">
          <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">Decryption</h3>
          <p className="text-sm text-[#94A3B8] leading-relaxed">
            Proses mengembalikan ciphertext menjadi plaintext menggunakan kunci yang sesuai.
          </p>
        </div>
      </div>
    </div>
  );
}
