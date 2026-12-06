import { ArrowRight, History, ShieldCheck } from 'lucide-react';

const TIMELINE_EVENTS = [
  {
    year: '1977',
    title: 'Standar DES Ditetapkan',
    desc: 'Data Encryption Standard (DES) menjadi standar enkripsi simetris pertama yang luas dipakai, tetapi ukuran kuncinya hanya 56 bit.',
  },
  {
    year: '2000',
    title: 'Rijndael Terpilih oleh NIST',
    desc: 'Algoritma Rijndael karya dua kriptografer Belgia, Joan Daemen dan Vincent Rijmen, memenangkan kompetisi terbuka NIST.',
  },
  {
    year: '2001',
    title: 'AES Resmi via FIPS 197',
    desc: 'NIST menetapkan Rijndael sebagai Advanced Encryption Standard (AES) melalui dokumen resmi FIPS 197 untuk menggantikan DES.',
  },
];

export function SlideAESHistory() {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-2.5">
          <p className="text-sm font-medium text-[#22D3EE]">Algoritma AES · Materi 04</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F8FAFC] tracking-tight">
            Pengertian dan Sejarah Algoritma AES (Advanced Encryption Standard)
          </h2>
          <p className="text-base text-[#94A3B8] leading-relaxed">
            AES adalah algoritma enkripsi simetris berbasis <strong className="text-[#F8FAFC]">block cipher</strong> yang memproses data menggunakan ukuran blok tetap sebesar <strong className="text-[#22D3EE]">128 bit (16 byte)</strong>.
          </p>
        </div>

        {/* DES -> AES transition callout */}
        <div className="lg:col-span-5 rounded-2xl bg-[#101A2B] border border-slate-800 p-5 space-y-3">
          <div className="flex items-center gap-2 text-xs font-medium text-[#22D3EE]">
            <ShieldCheck className="w-4 h-4" />
            <span>Transisi Standar Enkripsi</span>
          </div>
          <div className="flex items-center justify-between gap-3 bg-[#080D19] rounded-xl p-3.5 border border-slate-800">
            <div>
              <div className="font-display text-sm font-semibold text-[#94A3B8]">DES (1977)</div>
              <div className="font-mono text-xs text-slate-500 tabular-nums">
                Blok 64 bit · Kunci 56 bit
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-[#22D3EE] shrink-0" />
            <div className="text-right">
              <div className="font-display text-sm font-semibold text-[#F8FAFC]">AES (2001)</div>
              <div className="font-mono text-xs text-[#22D3EE] tabular-nums">
                Blok 128 bit · 128/192/256 bit
              </div>
            </div>
          </div>
          <p className="text-xs text-[#94A3B8] leading-relaxed">
            AES menggantikan DES yang ukuran kuncinya terlalu pendek dan rentan terhadap serangan brute-force modern.
          </p>
        </div>
      </div>

      {/* Horizontal History Timeline */}
      <div className="relative grid grid-cols-1 md:grid-cols-3 gap-5">
        {TIMELINE_EVENTS.map((ev) => (
          <div
            key={ev.year}
            className="rounded-2xl bg-[#101A2B] border border-slate-800 p-6 space-y-3 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-2xl font-bold text-[#22D3EE] tabular-nums">
                  {ev.year}
                </span>
                <History className="w-4 h-4 text-[#3B82F6]" />
              </div>
              <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">
                {ev.title}
              </h3>
              <p className="text-sm text-[#94A3B8] leading-relaxed">{ev.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Key Takeaways */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
        <div className="rounded-xl bg-[#162338]/60 border border-slate-800 px-4 py-3 text-[#F8FAFC]/90">
          Dikembangkan dari algoritma <strong className="text-[#22D3EE]">Rijndael</strong> dengan desain matematis yang terbuka.
        </div>
        <div className="rounded-xl bg-[#162338]/60 border border-slate-800 px-4 py-3 text-[#F8FAFC]/90">
          Menggantikan DES karena mendukung ukuran kunci yang jauh lebih panjang dan aman.
        </div>
        <div className="rounded-xl bg-[#162338]/60 border border-slate-800 px-4 py-3 text-[#F8FAFC]/90">
          Kini digunakan secara luas pada Wi-Fi, HTTPS, VPN, hingga enkripsi penyimpanan.
        </div>
      </div>
    </div>
  );
}
