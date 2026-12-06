import { AES_KEY_VARIANTS } from '../../data/presentationData';
import { ComparisonTable } from '../aes/ComparisonTable';

export function SlideAESKeySizes() {
  return (
    <div className="space-y-7">
      <div className="space-y-2 max-w-3xl">
        <p className="text-sm font-medium text-[#22D3EE]">Algoritma AES · Materi 07</p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F8FAFC] tracking-tight">
          Jenis Ukuran Kunci AES (128-bit, 192-bit, dan 256-bit)
        </h2>
        <p className="text-base text-[#94A3B8]">
          Semua varian AES tetap menggunakan ukuran blok <strong className="text-[#F8FAFC]">128 bit</strong>. Perbedaannya terletak pada panjang kunci rahasia dan jumlah putaran (round).
        </p>
      </div>

      {/* 3 Key Variant Visual Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {AES_KEY_VARIANTS.map((item) => (
          <div
            key={item.variant}
            className="rounded-2xl bg-[#101A2B] border border-slate-800 p-5 space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-baseline justify-between">
                <h3 className="font-display text-xl font-bold text-[#F8FAFC]">
                  {item.variant}
                </h3>
                <span className="font-mono text-sm font-semibold text-[#22D3EE] tabular-nums">
                  {item.rounds} Round
                </span>
              </div>

              {/* Visual Round Progress Bar */}
              <div className="space-y-1.5">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 14 }).map((_, idx) => (
                    <div
                      key={idx}
                      className={`h-2 flex-1 rounded-sm ${
                        idx < item.rounds ? 'bg-[#3B82F6]' : 'bg-slate-800/70'
                      }`}
                    />
                  ))}
                </div>
                <div className="flex justify-between font-mono text-[11px] text-[#94A3B8] tabular-nums">
                  <span>Kunci: {item.keyLengthBits} bit</span>
                  <span>Blok: {item.blockSizeBits} bit</span>
                </div>
              </div>

              <p className="text-sm text-[#94A3B8] leading-relaxed">{item.summary}</p>
            </div>

            <div className="border-t border-slate-800/80 pt-3 font-mono text-xs text-[#22D3EE] tabular-nums">
              {item.bruteForceSpace}
            </div>
          </div>
        ))}
      </div>

      {/* Full Comparison Table */}
      <ComparisonTable />

      <p className="text-sm text-[#94A3B8] leading-relaxed">
        Kunci yang lebih panjang memberikan ruang pencarian <em>brute-force</em> yang lebih besar. Baik <strong className="text-[#F8FAFC]">AES-128</strong> maupun <strong className="text-[#F8FAFC]">AES-256</strong> sama-sama merupakan pilihan yang kuat jika diimplementasikan dengan benar.
      </p>
    </div>
  );
}
