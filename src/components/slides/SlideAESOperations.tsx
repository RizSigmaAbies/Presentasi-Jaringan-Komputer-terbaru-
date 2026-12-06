import { ArrowRight } from 'lucide-react';
import { AESOperationVisualizer } from '../aes/AESOperationVisualizer';

export function SlideAESOperations() {
  return (
    <div className="space-y-5">
      <div className="space-y-1.5">
        <p className="text-sm font-medium text-[#22D3EE]">Algoritma AES · Materi 06</p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F8FAFC] tracking-tight">
          Tahapan Proses Enkripsi dan Dekripsi AES
        </h2>
        <p className="text-sm sm:text-base text-[#94A3B8]">
          Setelah kotak 4 × 4 siap, AES mengacak isinya secara berulang menggunakan 4 operasi utama berikut. Klik tiap tombol untuk melihat perubahannya.
        </p>
      </div>

      {/* Interactive Matrix Visualizer */}
      <AESOperationVisualizer />

      {/* Encryption & Decryption Round Structure */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-xl bg-[#101A2B] border border-slate-800 p-5 space-y-3">
          <h3 className="font-display text-base font-semibold text-[#F8FAFC]">
            Urutan Lengkap Enkripsi (Mengunci Data)
          </h3>
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#22D3EE]">
            <span className="px-2.5 py-1 rounded bg-[#080D19] border border-slate-800">
              1. Initial AddRoundKey
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
            <span className="px-2.5 py-1 rounded bg-[#080D19] border border-slate-800">
              2. Putaran Utama (9 / 11 / 13×)
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
            <span className="px-2.5 py-1 rounded bg-[#080D19] border border-slate-800">
              3. Putaran Terakhir
            </span>
          </div>
          <div className="text-xs text-[#94A3B8] space-y-1 leading-relaxed">
            <div>
              <strong className="text-[#F8FAFC]">Putaran Utama:</strong> SubBytes → ShiftRows → MixColumns → AddRoundKey
            </div>
            <div>
              <strong className="text-[#F8FAFC]">Putaran Terakhir:</strong> SubBytes → ShiftRows → AddRoundKey{' '}
              <span className="text-amber-300">(tanpa MixColumns)</span>
            </div>
          </div>
        </div>

        <div className="rounded-xl bg-[#101A2B] border border-slate-800 p-5 space-y-3">
          <h3 className="font-display text-base font-semibold text-[#F8FAFC]">
            Proses Dekripsi (Membuka Data Kembali)
          </h3>
          <p className="text-xs text-[#94A3B8] leading-relaxed">
            Prinsipnya seperti memutar mundur langkah enkripsi: penerima menjalankan kebalikan dari keempat operasi tadi dengan urutan Round Key yang dibalik:
          </p>
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#3B82F6]">
            <span>InvSubBytes</span>
            <span className="text-slate-600">·</span>
            <span>InvShiftRows</span>
            <span className="text-slate-600">·</span>
            <span>InvMixColumns</span>
            <span className="text-slate-600">·</span>
            <span>AddRoundKey (Terbalik)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
