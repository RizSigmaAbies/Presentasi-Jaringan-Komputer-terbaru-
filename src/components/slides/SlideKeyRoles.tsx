import { Eye, EyeOff, KeyRound, Lock, ShieldCheck } from 'lucide-react';
import { useState } from 'react';

export function SlideKeyRoles() {
  const [revealKey, setRevealKey] = useState(false);

  return (
    <div className="space-y-8">
      <div className="space-y-2 max-w-3xl">
        <p className="text-sm font-medium text-[#22D3EE]">Kriptografi Dasar · Materi 02</p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F8FAFC] tracking-tight">
          Fungsi dan Peran Kunci Privat dalam Kriptografi
        </h2>
      </div>

      {/* Three Primary Functions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="rounded-2xl bg-[#101A2B] border border-slate-800 p-6 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-[#3B82F6]/15 border border-[#3B82F6]/30 flex items-center justify-center text-[#22D3EE]">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">
            1. Confidentiality
          </h3>
          <p className="text-sm text-[#94A3B8] leading-relaxed">
            Menjaga kerahasiaan informasi agar isi pesan tidak mudah dibaca pihak lain yang tidak berhak.
          </p>
        </div>

        <div className="rounded-2xl bg-[#101A2B] border border-slate-800 p-6 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-[#3B82F6]/15 border border-[#3B82F6]/30 flex items-center justify-center text-[#22D3EE]">
            <Lock className="w-5 h-5" />
          </div>
          <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">
            2. Encryption &amp; Decryption
          </h3>
          <p className="text-sm text-[#94A3B8] leading-relaxed">
            Digunakan sebagai parameter utama dalam proses mengunci data dan membukanya kembali.
          </p>
        </div>

        <div className="rounded-2xl bg-[#101A2B] border border-slate-800 p-6 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-[#3B82F6]/15 border border-[#3B82F6]/30 flex items-center justify-center text-[#22D3EE]">
            <KeyRound className="w-5 h-5" />
          </div>
          <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">
            3. Key Security
          </h3>
          <p className="text-sm text-[#94A3B8] leading-relaxed">
            Kerahasiaan kunci menjadi faktor penentu utama dalam menjaga kekuatan keamanan seluruh sistem.
          </p>
        </div>
      </div>

      {/* Kerckhoffs's Principle Interactive Comparison */}
      <div className="rounded-2xl bg-[#101A2B] border border-slate-800 p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-6 space-y-3">
          <div className="text-xs font-medium text-[#22D3EE]">Prinsip Kerckhoffs (1883)</div>
          <blockquote className="text-lg sm:text-xl font-display font-medium text-[#F8FAFC] leading-relaxed">
            &ldquo;Keamanan suatu sistem kriptografi seharusnya bergantung pada kerahasiaan kunci, bukan pada kerahasiaan algoritmanya.&rdquo;
          </blockquote>
          <p className="text-sm text-[#94A3B8]">
            Standar seperti AES dipublikasikan agar dapat diaudit oleh peneliti keamanan di seluruh dunia.
          </p>
        </div>

        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Public Algorithm Box */}
          <div className="rounded-xl bg-[#162338] border border-[#3B82F6]/40 p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#22D3EE]">Algoritma (Publik)</span>
              <Eye className="w-4 h-4 text-[#22D3EE]" />
            </div>
            <div className="font-mono text-xs text-[#F8FAFC] bg-[#080D19] p-3 rounded-lg border border-slate-800 space-y-1">
              <div>SubBytes(State)</div>
              <div>ShiftRows(State)</div>
              <div>MixColumns(State)</div>
              <div>AddRoundKey(State)</div>
            </div>
            <p className="text-xs text-[#94A3B8]">
              Terbuka dan diketahui semua orang, termasuk penyerang.
            </p>
          </div>

          {/* Secret Key Box */}
          <div className="rounded-xl bg-[#162338] border border-slate-700 p-4 space-y-2.5 flex flex-col justify-between">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-amber-300">Secret Key (Rahasia)</span>
                {revealKey ? (
                  <Eye className="w-4 h-4 text-amber-300" />
                ) : (
                  <EyeOff className="w-4 h-4 text-[#94A3B8]" />
                )}
              </div>
              <div className="font-mono text-xs bg-[#080D19] p-3 rounded-lg border border-slate-800 text-center">
                {revealKey ? (
                  <span className="text-amber-300">2B 7E 15 16 28 AE D2 A6</span>
                ) : (
                  <span className="text-[#94A3B8]">•• •• •• •• •• •• •• ••</span>
                )}
              </div>
              <p className="text-xs text-[#94A3B8]">
                {revealKey
                  ? 'Peringatan: Jika kunci terbuka seperti ini, siapa pun dapat mendekripsi pesan.'
                  : 'Selama kunci ini terlindungi, data tetap aman walau algoritmanya diketahui publik.'}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setRevealKey((v) => !v)}
              className="w-full py-1.5 px-3 rounded-lg text-xs font-medium bg-[#080D19] border border-slate-700 hover:border-[#22D3EE] text-[#F8FAFC] transition-colors cursor-pointer"
            >
              {revealKey ? 'Sembunyikan Kunci Kembali' : 'Simulasikan Kunci Terbuka'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
