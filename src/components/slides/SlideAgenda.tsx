import { ArrowRight } from 'lucide-react';

interface SlideAgendaProps {
  onJumpToSlide: (index: number) => void;
}

const AGENDA_SESSIONS = [
  {
    sessionNumber: 'Sesi 01',
    title: 'Fondasi Kriptografi',
    subtitle: 'Konsep dasar pengamanan pesan dan peran kunci privat',
    targetSlideIndex: 2,
    items: [
      { num: '01', label: 'Pengertian kunci privat (Private Key)', slideIndex: 3 },
      { num: '02', label: 'Fungsi dan peran kunci privat dalam kriptografi', slideIndex: 4 },
      { num: '03', label: 'Prinsip kerja kriptografi simetris', slideIndex: 5 },
    ],
  },
  {
    sessionNumber: 'Sesi 02',
    title: 'Mengenal Algoritma AES',
    subtitle: 'Standar enkripsi blok modern dan cara kerjanya',
    targetSlideIndex: 7,
    items: [
      { num: '04', label: 'Pengertian dan sejarah algoritma AES (Advanced Encryption Standard)', slideIndex: 7 },
      { num: '05', label: 'Struktur dan cara kerja algoritma AES', slideIndex: 8 },
      { num: '06', label: 'Tahapan proses enkripsi dan dekripsi AES', slideIndex: 9 },
      { num: '07', label: 'Jenis ukuran kunci AES (128-bit, 192-bit, dan 256-bit)', slideIndex: 10 },
    ],
  },
  {
    sessionNumber: 'Sesi 03',
    title: 'Evaluasi dan Penerapan',
    subtitle: 'Keunggulan, keterbatasan, serta implementasi nyata',
    targetSlideIndex: 11,
    items: [
      { num: '08', label: 'Kelebihan dan kekurangan algoritma AES', slideIndex: 11 },
      { num: '09', label: 'Contoh penerapan AES dalam keamanan data dan jaringan komputer', slideIndex: 12 },
    ],
  },
];

export function SlideAgenda({ onJumpToSlide }: SlideAgendaProps) {
  return (
    <div className="space-y-8">
      <div className="max-w-3xl space-y-2">
        <p className="text-sm font-medium text-[#22D3EE]">Peta Materi Presentasi</p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F8FAFC] tracking-tight">
          Perjalanan Memahami Keamanan Data
        </h2>
        <p className="text-base text-[#94A3B8]">
          Sembilan topik utama yang dibagi menjadi tiga sesi berurutan, disertai sesi kuis singkat di tengah presentasi.
        </p>
      </div>

      {/* Horizontal 3-stage roadmap */}
      <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Connecting horizontal line on desktop */}
        <div
          className="hidden md:block absolute top-8 left-[16%] right-[16%] h-px bg-gradient-to-r from-[#3B82F6]/60 via-[#22D3EE]/60 to-[#3B82F6]/60"
          aria-hidden="true"
        />

        {AGENDA_SESSIONS.map((session, sIdx) => (
          <div
            key={session.sessionNumber}
            className="relative flex flex-col justify-between rounded-2xl bg-[#101A2B] border border-slate-800/90 p-6 space-y-5"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-[#22D3EE]">
                  {session.sessionNumber}
                </span>
                <span className="w-7 h-7 rounded-full bg-[#162338] border border-[#3B82F6]/60 flex items-center justify-center font-mono text-xs text-[#F8FAFC] tabular-nums">
                  {sIdx + 1}
                </span>
              </div>

              <div>
                <h3 className="font-display text-xl font-semibold text-[#F8FAFC]">
                  {session.title}
                </h3>
                <p className="text-sm text-[#94A3B8] mt-1 leading-relaxed">
                  {session.subtitle}
                </p>
              </div>

              <div className="border-t border-slate-800/80 pt-4 space-y-2.5">
                {session.items.map((item) => (
                  <button
                    key={item.num}
                    type="button"
                    onClick={() => onJumpToSlide(item.slideIndex)}
                    className="w-full text-left flex items-start gap-3 px-2.5 py-2 rounded-lg hover:bg-[#162338] transition-colors group cursor-pointer"
                  >
                    <span className="font-mono text-xs text-[#3B82F6] group-hover:text-[#22D3EE] tabular-nums pt-0.5 shrink-0">
                      {item.num}.
                    </span>
                    <span className="text-sm text-[#F8FAFC]/90 group-hover:text-[#F8FAFC] leading-snug">
                      {item.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => onJumpToSlide(session.targetSlideIndex)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#22D3EE] hover:text-[#F8FAFC] transition-colors pt-1 cursor-pointer self-start"
            >
              <span>Masuk ke {session.sessionNumber}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
