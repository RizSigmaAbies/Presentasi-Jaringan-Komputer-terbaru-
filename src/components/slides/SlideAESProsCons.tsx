import { AlertTriangle, CheckCircle2 } from 'lucide-react';

const ADVANTAGES = [
  'Memiliki performa enkripsi dan dekripsi yang cepat serta efisien.',
  'Merupakan standar terbuka (FIPS 197) yang telah diuji luas oleh komunitas keamanan global.',
  'Mendukung fleksibilitas panjang kunci 128 bit, 192 bit, dan 256 bit.',
  'Didukung akselerasi perangkat keras (seperti instruksi AES-NI) pada banyak prosesor modern.',
];

const CHALLENGES = [
  'Membutuhkan mekanisme distribusi kunci rahasia yang aman antara pengirim dan penerima.',
  'Penggunaan mode operasi yang keliru dapat mengurangi keamanan secara drastis.',
  'Pengelolaan kunci yang buruk (misalnya kunci disimpan sembarangan) dapat membahayakan seluruh data.',
  'AES sendiri tidak otomatis menyediakan autentikasi integritas data untuk semua mode penggunaannya.',
];

export function SlideAESProsCons() {
  return (
    <div className="space-y-7">
      <div className="space-y-2 max-w-3xl">
        <p className="text-sm font-medium text-[#22D3EE]">Evaluasi Algoritma · Materi 08</p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F8FAFC] tracking-tight">
          Kelebihan dan Kekurangan Algoritma AES
        </h2>
        <p className="text-base text-[#94A3B8]">
          Serangan <em>brute-force</em> terhadap panjang kunci AES standar tidak praktis dilakukan dengan teknologi komputasi saat ini, namun implementasinya tetap memerlukan kehati-hatian.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Advantages Column */}
        <div className="rounded-2xl bg-[#101A2B] border border-emerald-500/30 p-6 space-y-4">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <h3 className="font-display text-xl font-semibold text-[#F8FAFC]">
              Kelebihan AES
            </h3>
          </div>
          <ul className="space-y-3">
            {ADVANTAGES.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm text-[#F8FAFC]/90 leading-relaxed">
                <span className="font-mono text-xs text-emerald-400 tabular-nums pt-0.5">
                  0{idx + 1}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Challenges Column */}
        <div className="rounded-2xl bg-[#101A2B] border border-amber-400/30 p-6 space-y-4">
          <div className="flex items-center gap-2.5">
            <AlertTriangle className="w-5 h-5 text-amber-400" />
            <h3 className="font-display text-xl font-semibold text-[#F8FAFC]">
              Kekurangan &amp; Tantangan
            </h3>
          </div>
          <ul className="space-y-3">
            {CHALLENGES.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm text-[#F8FAFC]/90 leading-relaxed">
                <span className="font-mono text-xs text-amber-400 tabular-nums pt-0.5">
                  0{idx + 1}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Mode of Operation Concrete Examples */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-xl bg-[#162338]/70 border border-slate-800 p-4 space-y-1">
          <div className="text-xs font-mono font-semibold text-amber-300">Hindari Mode ECB</div>
          <p className="text-xs text-[#94A3B8] leading-relaxed">
            Mode ECB mengenkripsi blok yang sama menjadi hasil yang sama, sehingga dapat memperlihatkan pola data asli.
          </p>
        </div>
        <div className="rounded-xl bg-[#162338]/70 border border-slate-800 p-4 space-y-1">
          <div className="text-xs font-mono font-semibold text-[#22D3EE]">Mode CBC</div>
          <p className="text-xs text-[#94A3B8] leading-relaxed">
            Menyamarkan pola blok memakai Initialization Vector (IV), namun tetap membutuhkan mekanisme autentikasi tambahan yang tepat.
          </p>
        </div>
        <div className="rounded-xl bg-[#162338]/70 border border-slate-800 p-4 space-y-1">
          <div className="text-xs font-mono font-semibold text-emerald-300">Mode AES-GCM</div>
          <p className="text-xs text-[#94A3B8] leading-relaxed">
            Merupakan pilihan modern yang menyediakan kerahasiaan (enkripsi) sekaligus autentikasi integritas data secara bersamaan.
          </p>
        </div>
      </div>
    </div>
  );
}
