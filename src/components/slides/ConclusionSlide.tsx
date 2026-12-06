export function ConclusionSlide() {
  const summaryPoints = [
    {
      num: '01',
      title: 'Kunci Privat (Secret Key)',
      desc: 'Merupakan komponen penting dalam kriptografi simetris dan harus dijaga kerahasiaannya agar data tetap terlindungi.',
    },
    {
      num: '02',
      title: 'Kriptografi Simetris',
      desc: 'Menggunakan kunci rahasia yang sama untuk melakukan proses enkripsi di sisi pengirim dan dekripsi di sisi penerima.',
    },
    {
      num: '03',
      title: 'Algoritma AES',
      desc: 'Merupakan standar enkripsi yang menggunakan blok 128 bit, matriks State 4 × 4, dan tiga pilihan panjang kunci (128, 192, dan 256 bit).',
    },
  ];

  return (
    <div className="space-y-8">
      <div className="space-y-2 max-w-3xl">
        <p className="text-sm font-medium text-[#22D3EE]">Penutup · Rangkuman Materi</p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F8FAFC] tracking-tight">
          Apa yang Kita Pelajari Hari Ini?
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {summaryPoints.map((pt) => (
          <div
            key={pt.num}
            className="rounded-2xl bg-[#101A2B] border border-slate-800 p-6 space-y-3"
          >
            <div className="font-mono text-2xl font-bold text-[#22D3EE] tabular-nums">
              {pt.num}
            </div>
            <h3 className="font-display text-xl font-semibold text-[#F8FAFC]">
              {pt.title}
            </h3>
            <p className="text-sm text-[#94A3B8] leading-relaxed">{pt.desc}</p>
          </div>
        ))}
      </div>

      {/* Closing Quote */}
      <div className="rounded-2xl bg-gradient-to-r from-[#101A2B] via-[#162338] to-[#101A2B] border border-[#3B82F6]/35 p-7 text-center">
        <blockquote className="font-display text-lg sm:text-2xl font-semibold text-[#F8FAFC] max-w-3xl mx-auto leading-relaxed">
          &ldquo;Keamanan data bukan hanya tentang bagaimana data dienkripsi, tetapi juga bagaimana kunci rahasia dikelola.&rdquo;
        </blockquote>
      </div>
    </div>
  );
}
