import { ArrowRight, CheckCircle2, KeyRound, Lock, Radio, Send, Unlock } from 'lucide-react';
import { useState } from 'react';

type TransmissionPhase = 'idle' | 'encrypting' | 'transit' | 'decrypted';

export function SlideSymmetricPrinciple() {
  const [phase, setPhase] = useState<TransmissionPhase>('idle');

  const runSimulation = () => {
    setPhase('encrypting');
    setTimeout(() => setPhase('transit'), 650);
    setTimeout(() => setPhase('decrypted'), 1450);
  };

  return (
    <div className="space-y-7">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-sm font-medium text-[#22D3EE]">Kriptografi Dasar · Materi 03</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F8FAFC] tracking-tight">
            Prinsip Kerja Kriptografi Simetris
          </h2>
          <p className="text-base text-[#94A3B8]">
            Metode enkripsi yang menggunakan satu kunci rahasia yang sama untuk proses enkripsi maupun dekripsi.
          </p>
        </div>

        <button
          type="button"
          onClick={runSimulation}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#3B82F6] hover:bg-[#2563EB] text-white text-sm font-medium transition-colors shrink-0 cursor-pointer whitespace-nowrap"
        >
          <Send className="w-4 h-4" />
          <span>{phase === 'idle' ? 'Kirim Pesan Simetris' : 'Ulangi Simulasi'}</span>
        </button>
      </div>

      {/* Interactive Symmetric Diagram */}
      <div className="rounded-2xl bg-[#101A2B] border border-slate-800 p-6 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-11 gap-4 items-center">
          {/* Pengirim */}
          <div
            className={`lg:col-span-3 rounded-xl p-4 border transition-colors ${
              phase === 'encrypting'
                ? 'bg-[#162338] border-[#22D3EE]'
                : 'bg-[#080D19]/80 border-slate-800'
            }`}
          >
            <div className="text-xs font-medium text-[#22D3EE] mb-2">1. Pengirim</div>
            <div className="space-y-2">
              <div className="rounded-lg bg-[#101A2B] border border-slate-800 px-3 py-2">
                <div className="text-[11px] text-[#94A3B8]">Plaintext</div>
                <div className="font-mono text-xs text-[#F8FAFC]">NILAI_UAS_100</div>
              </div>
              <div className="flex items-center gap-2 text-xs text-[#3B82F6]">
                <Lock className="w-3.5 h-3.5" />
                <span>Encryption + Secret Key</span>
              </div>
            </div>
          </div>

          <div className="hidden lg:flex lg:col-span-1 justify-center">
            <ArrowRight className="w-5 h-5 text-slate-600" />
          </div>

          {/* Jaringan */}
          <div
            className={`lg:col-span-3 rounded-xl p-4 border transition-colors ${
              phase === 'transit'
                ? 'bg-[#162338] border-[#3B82F6]'
                : 'bg-[#080D19]/80 border-slate-800'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-[#94A3B8]">2. Jaringan Publik</span>
              <Radio className="w-4 h-4 text-[#3B82F6]" />
            </div>
            <div className="rounded-lg bg-[#101A2B] border border-slate-800 px-3 py-2.5 text-center space-y-1">
              <div className="text-[11px] text-[#94A3B8]">Ciphertext Melintas</div>
              <div className="font-mono text-xs text-[#22D3EE] tabular-nums">
                9F 3A C1 08 7E 4D B2
              </div>
            </div>
            <div className="text-[11px] text-slate-500 mt-2 text-center">
              Aman meski jalur jaringan disadap
            </div>
          </div>

          <div className="hidden lg:flex lg:col-span-1 justify-center">
            <ArrowRight className="w-5 h-5 text-slate-600" />
          </div>

          {/* Penerima */}
          <div
            className={`lg:col-span-3 rounded-xl p-4 border transition-colors ${
              phase === 'decrypted'
                ? 'bg-[#162338] border-emerald-500/70'
                : 'bg-[#080D19]/80 border-slate-800'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-[#22D3EE]">3. Penerima</span>
              {phase === 'decrypted' && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs text-[#3B82F6]">
                <Unlock className="w-3.5 h-3.5" />
                <span>Decryption + Secret Key</span>
              </div>
              <div className="rounded-lg bg-[#101A2B] border border-slate-800 px-3 py-2">
                <div className="text-[11px] text-[#94A3B8]">Plaintext Terbaca</div>
                <div className="font-mono text-xs text-[#F8FAFC]">
                  {phase === 'decrypted' ? 'NILAI_UAS_100' : 'Menunggu ciphertext...'}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Shared Secret Key Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 rounded-xl bg-[#162338]/70 border border-[#3B82F6]/30 px-4 py-3 text-sm">
          <KeyRound className="w-4 h-4 text-[#22D3EE] shrink-0" />
          <span className="text-[#F8FAFC] font-medium">Secret Key Identik:</span>
          <span className="font-mono text-xs text-[#22D3EE]">Kunci_Gembok_Salinan_Sama</span>
          <span className="text-xs text-[#94A3B8]">
            (Analogi: dua orang memegang salinan kunci gembok yang persis sama)
          </span>
        </div>
      </div>

      {/* 4 Key Takeaways */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            title: 'Proses Relatif Cepat',
            desc: 'Operasi matematika yang efisien sehingga ringan dijalankan di berbagai perangkat.',
          },
          {
            title: 'Cocok untuk Data Besar',
            desc: 'Ideal untuk mengenkripsi file berukuran besar, aliran video, maupun lalu lintas jaringan.',
          },
          {
            title: 'Wajib Kunci yang Sama',
            desc: 'Pengirim dan penerima harus memiliki kunci rahasia yang sama sebelum berkomunikasi.',
          },
          {
            title: 'Tantangan Distribusi Kunci',
            desc: 'Membutuhkan mekanisme pertukaran kunci yang aman agar tidak dicegat di jalan.',
          },
        ].map((point) => (
          <div
            key={point.title}
            className="rounded-xl bg-[#101A2B] border border-slate-800/90 p-4 space-y-1.5"
          >
            <h3 className="font-display text-sm font-semibold text-[#F8FAFC]">{point.title}</h3>
            <p className="text-xs text-[#94A3B8] leading-relaxed">{point.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
