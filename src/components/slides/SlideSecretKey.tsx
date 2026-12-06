import { KeyRound, Lock, ShieldAlert, Users } from 'lucide-react';

export function SlideSecretKey() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      {/* Left Explanation Column */}
      <div className="lg:col-span-7 space-y-6">
        <div className="space-y-2">
          <p className="text-sm font-medium text-[#22D3EE]">Kriptografi Dasar · Materi 01</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F8FAFC] tracking-tight">
            Pengertian Kunci Privat (Private Key)
          </h2>
          <p className="text-base text-[#94A3B8] leading-relaxed">
            Dalam konteks sistem simetris seperti AES, <strong className="text-[#F8FAFC]">kunci privat</strong> (yang secara teknis disebut <strong className="text-[#22D3EE]">Secret Key</strong>) adalah nilai rahasia berupa rangkaian bit yang digunakan untuk mengenkripsi sekaligus mendekripsi data.
          </p>
        </div>

        <ul className="space-y-3 text-sm sm:text-base text-[#F8FAFC]/90">
          <li className="flex items-start gap-3">
            <Users className="w-5 h-5 text-[#22D3EE] shrink-0 mt-0.5" />
            <span>Kunci digunakan bersama oleh pihak pengirim dan penerima yang berkomunikasi.</span>
          </li>
          <li className="flex items-start gap-3">
            <KeyRound className="w-5 h-5 text-[#3B82F6] shrink-0 mt-0.5" />
            <span>Kunci inilah yang menentukan hasil keluaran dari proses enkripsi.</span>
          </li>
          <li className="flex items-start gap-3">
            <Lock className="w-5 h-5 text-[#22D3EE] shrink-0 mt-0.5" />
            <span>Kunci harus selalu dijaga kerahasiaannya selama penyimpanan maupun pengiriman.</span>
          </li>
          <li className="flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <span>Jika kunci diketahui pihak yang tidak berwenang, keamanan data yang bergantung pada kunci tersebut dapat terancam.</span>
          </li>
        </ul>

        {/* Terminology & Analogy */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
          <div className="rounded-xl bg-[#101A2B] border border-slate-800 p-4 space-y-1.5">
            <div className="text-xs font-medium text-[#22D3EE]">Analogi Sehari-hari</div>
            <p className="text-sm text-[#94A3B8] leading-relaxed">
              &ldquo;Kunci privat ini seperti kunci gembok. Algoritma adalah mekanisme gemboknya, sedangkan kunci rahasia digunakan untuk mengunci dan membuka.&rdquo;
            </p>
          </div>
          <div className="rounded-xl bg-[#101A2B] border border-[#3B82F6]/35 p-4 space-y-1.5">
            <div className="text-xs font-medium text-[#3B82F6]">Catatan Terminologi</div>
            <p className="text-sm text-[#94A3B8] leading-relaxed">
              Di literatur kriptografi, <em className="text-[#F8FAFC] not-italic font-medium">Private Key</em> umumnya merujuk pada pasangan kunci asimetris, sedangkan kunci tunggal pada AES disebut <em className="text-[#F8FAFC] not-italic font-medium">Secret Key</em> (kunci rahasia privat).
            </p>
          </div>
        </div>
      </div>

      {/* Right Visual Column: Padlock + Shared Secret Key between Two Parties */}
      <div className="lg:col-span-5">
        <div className="rounded-2xl bg-[#101A2B] border border-slate-800 p-6 space-y-6">
          <div className="text-center space-y-1">
            <h3 className="font-display text-base font-semibold text-[#F8FAFC]">
              Satu Kunci Rahasia Bersama
            </h3>
            <p className="text-xs text-[#94A3B8]">
              Dua pihak yang berkomunikasi memegang salinan Secret Key yang identik
            </p>
          </div>

          <svg
            viewBox="0 0 380 260"
            className="w-full h-auto"
            role="img"
            aria-label="Ilustrasi gembok dan satu kunci rahasia yang digunakan oleh pengirim dan penerima"
          >
            {/* Pengirim */}
            <rect x="20" y="34" width="110" height="72" rx="12" fill="#162338" stroke="#334155" strokeWidth="1.5" />
            <text x="75" y="65" textAnchor="middle" fill="#F8FAFC" fontSize="13" fontWeight="600">
              Pengirim
            </text>
            <text x="75" y="86" textAnchor="middle" fill="#22D3EE" fontSize="11" fontFamily="JetBrains Mono, monospace">
              Key: A4-9F
            </text>

            {/* Penerima */}
            <rect x="250" y="34" width="110" height="72" rx="12" fill="#162338" stroke="#334155" strokeWidth="1.5" />
            <text x="305" y="65" textAnchor="middle" fill="#F8FAFC" fontSize="13" fontWeight="600">
              Penerima
            </text>
            <text x="305" y="86" textAnchor="middle" fill="#22D3EE" fontSize="11" fontFamily="JetBrains Mono, monospace">
              Key: A4-9F
            </text>

            {/* Connection lines to central padlock */}
            <path d="M 75 106 V 180 H 146" fill="none" stroke="#3B82F6" strokeWidth="2" strokeDasharray="5 4" />
            <path d="M 305 106 V 180 H 234" fill="none" stroke="#3B82F6" strokeWidth="2" strokeDasharray="5 4" />

            {/* Central Padlock */}
            <rect x="150" y="152" width="80" height="66" rx="10" fill="#162338" stroke="#22D3EE" strokeWidth="2" />
            <path
              d="M 168 152 V 134 C 168 120 178 112 190 112 C 202 112 212 120 212 134 V 152"
              fill="none"
              stroke="#3B82F6"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <circle cx="190" cy="182" r="7" fill="#22D3EE" />
            <rect x="188" y="186" width="4" height="12" rx="2" fill="#22D3EE" />

            <text x="190" y="242" textAnchor="middle" fill="#94A3B8" fontSize="11">
              Algoritma = Gembok · Secret Key = Anak Kunci
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
}
