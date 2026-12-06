import { BookOpen, Info, KeyRound } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  INITIAL_STATE_MATRIX,
  SAMPLE_KEY_MATRIX,
  SAMPLE_PLAINTEXT_BYTES,
  SAMPLE_PLAINTEXT_CHARS,
  SAMPLE_ROUND_KEY_1,
  toHex,
} from '../../utils/aesMath';
import { AESStateMatrix } from '../aes/AESStateMatrix';

type StructureStage = 'bytes' | 'matrix' | 'roundkey';

export function SlideAESStructure() {
  const [stage, setStage] = useState<StructureStage>('matrix');
  const [activeNote, setActiveNote] = useState<'none' | 'glossary' | 'padding'>('none');

  // Column-major character labels matching INITIAL_STATE_MATRIX
  const charMatrix = useMemo(() => {
    const grid: string[][] = [
      ['', '', '', ''],
      ['', '', '', ''],
      ['', '', '', ''],
      ['', '', '', ''],
    ];
    for (let i = 0; i < 16; i++) {
      grid[i % 4][Math.floor(i / 4)] = SAMPLE_PLAINTEXT_CHARS[i] ?? '';
    }
    return grid;
  }, []);

  const toggleNote = (target: 'glossary' | 'padding') => {
    setActiveNote((prev) => (prev === target ? 'none' : target));
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <p className="text-sm font-medium text-[#22D3EE]">Algoritma AES · Materi 05</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F8FAFC] tracking-tight">
            Struktur dan Cara Kerja Algoritma AES
          </h2>
          <p className="text-sm sm:text-base text-[#94A3B8]">
            Cara membayangkan AES: pesan dipotong per <strong className="text-[#F8FAFC]">16 huruf (16 byte)</strong>, ditata menjadi <strong className="text-[#F8FAFC]">kotak 4 × 4</strong>, lalu diproses memakai <strong className="text-[#F8FAFC]">kunci putaran</strong>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => toggleNote('glossary')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
              activeNote === 'glossary'
                ? 'bg-[#3B82F6]/20 border-[#3B82F6] text-[#F8FAFC]'
                : 'border-slate-700 bg-[#101A2B] text-[#22D3EE] hover:border-[#22D3EE]'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Kamus Istilah Singkat</span>
          </button>

          <button
            type="button"
            onClick={() => toggleNote('padding')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
              activeNote === 'padding'
                ? 'bg-[#3B82F6]/20 border-[#3B82F6] text-[#F8FAFC]'
                : 'border-slate-700 bg-[#101A2B] text-[#94A3B8] hover:text-[#F8FAFC]'
            }`}
          >
            <Info className="w-4 h-4" />
            <span>Catatan Padding</span>
          </button>
        </div>
      </div>

      {activeNote === 'glossary' && (
        <div className="rounded-xl bg-[#162338] border border-[#22D3EE]/45 px-5 py-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs leading-relaxed">
          <div>
            <div className="font-semibold text-[#22D3EE] mb-0.5">1 Byte = 8 Bit = 1 Huruf</div>
            <p className="text-[#F8FAFC]/85">
              Satu huruf seperti <code className="font-mono">J</code> disimpan komputer sebagai 1 byte (8 bit). Jadi 16 huruf = 16 byte = 128 bit.
            </p>
          </div>
          <div>
            <div className="font-semibold text-[#22D3EE] mb-0.5">Hexadecimal (Hex)</div>
            <p className="text-[#F8FAFC]/85">
              Cara ringkas menulis nilai 1 byte dengan 2 digit (0–9 dan A–F). Contoh: huruf <code className="font-mono">J</code> bernilai <code className="font-mono">4A</code>.
            </p>
          </div>
          <div>
            <div className="font-semibold text-[#22D3EE] mb-0.5">State Matrix</div>
            <p className="text-[#F8FAFC]/85">
              &ldquo;Meja kerja&rdquo; AES berupa tabel 4 × 4 kotak tempat 16 byte data disusun dan diacak.
            </p>
          </div>
          <div>
            <div className="font-semibold text-[#22D3EE] mb-0.5">Round Key (Kunci Putaran)</div>
            <p className="text-[#F8FAFC]/85">
              Kunci turunan yang dibuat dari kunci privat awal agar setiap putaran pengacakan memakai kunci berbeda.
            </p>
          </div>
        </div>
      )}

      {activeNote === 'padding' && (
        <div className="rounded-xl bg-[#162338] border border-[#3B82F6]/50 px-5 py-3.5 text-sm text-[#F8FAFC]/90 leading-relaxed">
          <strong className="text-[#22D3EE]">Catatan Teknis Mode Operasi:</strong> Karena ukuran blok AES selalu tetap 128 bit (16 byte), data yang tidak pas kelipatan 16 byte perlu ditangani sesuai mode operasi. Contohnya, mode <strong>CBC</strong> biasanya menambahkan <em>padding</em> (pengisi kosong), sedangkan mode <strong>GCM</strong> tidak memerlukan padding seperti CBC.
        </div>
      )}

      {/* 3 Progressive Steps */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button
          type="button"
          onClick={() => setStage('bytes')}
          className={`text-left rounded-xl border p-4 transition-all cursor-pointer ${
            stage === 'bytes'
              ? 'bg-[#162338] border-[#22D3EE]'
              : 'bg-[#101A2B] border-slate-800 hover:border-slate-700'
          }`}
        >
          <div className="font-mono text-xs text-[#22D3EE] mb-1">Langkah 1 · Block Size</div>
          <div className="font-display text-base font-semibold text-[#F8FAFC]">
            Potong Data Jadi 16 Byte (128 Bit)
          </div>
          <p className="text-xs text-[#94A3B8] mt-1 leading-relaxed">
            Pesan &ldquo;JARINGANKOMPUTER&rdquo; pas berisi 16 huruf. Tiap huruf = 1 byte, sehingga membentuk 1 blok 128 bit.
          </p>
        </button>

        <button
          type="button"
          onClick={() => setStage('matrix')}
          className={`text-left rounded-xl border p-4 transition-all cursor-pointer ${
            stage === 'matrix'
              ? 'bg-[#162338] border-[#22D3EE]'
              : 'bg-[#101A2B] border-slate-800 hover:border-slate-700'
          }`}
        >
          <div className="font-mono text-xs text-[#22D3EE] mb-1">Langkah 2 · State Matrix</div>
          <div className="font-display text-base font-semibold text-[#F8FAFC]">
            Susun ke Kotak 4 × 4
          </div>
          <p className="text-xs text-[#94A3B8] mt-1 leading-relaxed">
            Ke-16 huruf ditata menjadi 4 baris × 4 kolom (diisi ke bawah per kolom: J-A-R-I, N-G-A-N, dst.).
          </p>
        </button>

        <button
          type="button"
          onClick={() => setStage('roundkey')}
          className={`text-left rounded-xl border p-4 transition-all cursor-pointer ${
            stage === 'roundkey'
              ? 'bg-[#162338] border-[#22D3EE]'
              : 'bg-[#101A2B] border-slate-800 hover:border-slate-700'
          }`}
        >
          <div className="font-mono text-xs text-[#22D3EE] mb-1">Langkah 3 · Key Expansion</div>
          <div className="font-display text-base font-semibold text-[#F8FAFC]">
            Siapkan Kunci Tiap Putaran
          </div>
          <p className="text-xs text-[#94A3B8] mt-1 leading-relaxed">
            Kunci privat awal dipecah dan diperluas menjadi beberapa <em>Round Key</em> agar setiap putaran memakai kunci berbeda.
          </p>
        </button>
      </div>

      {/* Interactive Matrix Visualization */}
      <div className="rounded-2xl bg-[#101A2B] border border-slate-800 p-5 sm:p-6 space-y-5">
        {/* Byte stream strip with both Letter and Hex */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-[#94A3B8]">
              16 Huruf Masukan = 16 Byte (ditampilkan huruf asli dan kode hex-nya):
            </span>
            <span className="font-mono text-[#22D3EE] tabular-nums">Total: 16 byte = 128 bit</span>
          </div>
          <div className="grid grid-cols-8 sm:grid-cols-16 gap-1.5">
            {SAMPLE_PLAINTEXT_BYTES.map((b, idx) => (
              <div
                key={idx}
                className={`rounded border px-1 py-1.5 text-center font-mono tabular-nums transition-colors ${
                  stage === 'bytes'
                    ? 'bg-[#22D3EE]/15 border-[#22D3EE] text-[#F8FAFC]'
                    : 'bg-[#080D19] border-slate-800 text-[#94A3B8]'
                }`}
              >
                <div className="text-xs font-bold text-[#F8FAFC]">
                  {SAMPLE_PLAINTEXT_CHARS[idx]}
                </div>
                <div className="text-[10px] text-[#22D3EE]">{toHex(b)}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Matrices Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <div className="rounded-xl bg-[#080D19]/60 border border-slate-800 p-4 space-y-2">
            <AESStateMatrix
              matrix={INITIAL_STATE_MATRIX}
              labelMatrix={charMatrix}
              title="State Matrix 4 × 4 (Kotak Data)"
              subtitle="Baca dari atas ke bawah per kolom"
              highlightMode={stage === 'matrix' ? 'all' : 'changed'}
              accentColor="cyan"
            />
            <p className="text-xs text-[#94A3B8] pt-1">
              Perhatikan kolom 1 bertuliskan <strong className="text-[#F8FAFC]">J-A-R-I</strong>, kolom 2 <strong className="text-[#F8FAFC]">N-G-A-N</strong>, kolom 3 <strong className="text-[#F8FAFC]">K-O-M-P</strong>, dan kolom 4 <strong className="text-[#F8FAFC]">U-T-E-R</strong>.
            </p>
          </div>

          <div className="rounded-xl bg-[#080D19]/60 border border-slate-800 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#F8FAFC]">
                <KeyRound className="w-4 h-4 text-[#3B82F6]" />
                <span>
                  {stage === 'roundkey'
                    ? 'Round Key Putaran 1 (Hasil Ekspansi)'
                    : 'Round Key 0 (Kunci Privat Awal)'}
                </span>
              </div>
              <span className="font-mono text-[11px] text-[#22D3EE]">128 bit</span>
            </div>

            <AESStateMatrix
              matrix={stage === 'roundkey' ? SAMPLE_ROUND_KEY_1 : SAMPLE_KEY_MATRIX}
              previousMatrix={stage === 'roundkey' ? SAMPLE_KEY_MATRIX : undefined}
              highlightMode={stage === 'roundkey' ? 'changed' : 'all'}
              accentColor="blue"
            />

            <p className="text-xs text-[#94A3B8]">
              {stage === 'roundkey'
                ? 'Melalui Key Expansion, kunci awal diubah menjadi Round Key baru untuk putaran berikutnya.'
                : 'Kunci privat 16 byte juga disusun menjadi kotak 4 × 4 agar mudah dipasangkan dengan State Matrix.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
