import { RotateCcw } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  INITIAL_STATE_MATRIX,
  SAMPLE_KEY_MATRIX,
  SAMPLE_ROUND_KEY_1,
  addRoundKey,
  mixColumns,
  shiftRows,
  subBytes,
  toHex,
} from '../../utils/aesMath';
import { AESStateMatrix } from './AESStateMatrix';

type AESOpId = 'initial' | 'subbytes' | 'shiftrows' | 'mixcolumns' | 'addroundkey';

interface OperationSpec {
  id: AESOpId;
  label: string;
  inverseLabel: string;
  simpleTitle: string;
  analogy: string;
  description: string;
  inverseDescription: string;
  pointerText: string;
}

const OPERATIONS: OperationSpec[] = [
  {
    id: 'initial',
    label: 'Initial AddRoundKey',
    inverseLabel: 'AddRoundKey (Awal Dekripsi)',
    simpleTitle: 'Tahap Awal: Campur dengan Kunci Pertama',
    analogy: 'Analogi: Mengunci kotak dengan kunci awal sebelum isi di dalamnya mulai diacak.',
    description:
      'Sebelum putaran pertama dimulai, setiap kotak pada State Matrix digabung dengan Kunci Awal (Round Key 0) memakai operasi logika XOR.',
    inverseDescription:
      'Saat dekripsi, proses diawali dengan operasi XOR memakai kunci putaran terakhir dalam urutan terbalik.',
    pointerText: 'Semua kotak digabung dengan Round Key 0 (4A ⊕ 2B = 61).',
  },
  {
    id: 'subbytes',
    label: 'SubBytes',
    inverseLabel: 'InvSubBytes',
    simpleTitle: '1. SubBytes — Tukar Nilai Tiap Kotak',
    analogy: 'Analogi: Seperti buku kamus sandi — setiap angka ditukar memakai tabel pengganti standar (S-Box).',
    description:
      'Setiap kotak diganti satu per satu memakai tabel substitusi resmi AES (S-Box) agar polanya tidak bisa ditebak secara lurus.',
    inverseDescription:
      'InvSubBytes membalikkan nilai tiap kotak memakai tabel Inverse S-Box agar kembali ke angka sebelum ditukar.',
    pointerText: 'Lihat kotak pojok kiri atas: nilai 61 ditukar lewat tabel S-Box menjadi EF.',
  },
  {
    id: 'shiftrows',
    label: 'ShiftRows',
    inverseLabel: 'InvShiftRows',
    simpleTitle: '2. ShiftRows — Geser Posisi Baris ke Kiri',
    analogy: 'Analogi: Seperti menggeser 4 laci ke kiri dengan jarak berbeda agar isi tiap kolom saling berpindah.',
    description:
      'Baris 1 tetap diam, Baris 2 digeser ke kiri 1 langkah, Baris 3 geser 2 langkah, dan Baris 4 geser 3 langkah. Perhatikan warna kolom yang bergeser!',
    inverseDescription:
      'InvShiftRows menggeser setiap baris ke arah kanan dengan jumlah langkah yang sama agar posisinya kembali semula.',
    pointerText: 'Warna menunjukkan asal kolom: terlihat jelas tiap baris bergeser ke kiri (0, 1, 2, 3 langkah).',
  },
  {
    id: 'mixcolumns',
    label: 'MixColumns',
    inverseLabel: 'InvMixColumns',
    simpleTitle: '3. MixColumns — Aduk Isi Setiap Kolom',
    analogy: 'Analogi: Seperti memblender 4 angka dalam satu kolom vertikal agar saling memengaruhi.',
    description:
      'Keempat kotak pada tiap kolom (atas ke bawah) dicampur dengan rumus perkalian matriks AES. Catatan: langkah ini dilewati pada putaran terakhir.',
    inverseDescription:
      'InvMixColumns memakai rumus kebalikannya untuk memisahkan kembali campuran 4 angka pada setiap kolom.',
    pointerText: 'Perhatikan Kolom 1 (disorot biru): 4 nilai vertikal dicampur bersama menjadi 4 nilai baru.',
  },
  {
    id: 'addroundkey',
    label: 'AddRoundKey',
    inverseLabel: 'AddRoundKey (Terbalik)',
    simpleTitle: '4. AddRoundKey — Kunci dengan Round Key',
    analogy: 'Analogi: Mengunci hasil adukan dengan kunci khusus untuk putaran tersebut.',
    description:
      'State Matrix hasil adukan kembali digabung dengan Round Key putaran berjalan memakai operasi XOR.',
    inverseDescription:
      'Sifat unik XOR: jika data di-XOR lagi dengan kunci yang sama saat dekripsi, hasilnya otomatis kembali seperti semula.',
    pointerText: 'Pengaruh kunci privat masuk di setiap putaran sehingga tanpa kunci yang benar, hasil tak bisa dibuka.',
  },
];

export function AESOperationVisualizer() {
  const [selectedOp, setSelectedOp] = useState<AESOpId>('initial');
  const [mode, setMode] = useState<'encrypt' | 'decrypt'>('encrypt');

  const states = useMemo(() => {
    const afterInitial = addRoundKey(INITIAL_STATE_MATRIX, SAMPLE_KEY_MATRIX);
    const afterSubBytes = subBytes(afterInitial);
    const afterShiftRows = shiftRows(afterSubBytes);
    const afterMixColumns = mixColumns(afterShiftRows);
    const afterAddRoundKey = addRoundKey(afterMixColumns, SAMPLE_ROUND_KEY_1);

    return {
      input: INITIAL_STATE_MATRIX,
      initial: afterInitial,
      subbytes: afterSubBytes,
      shiftrows: afterShiftRows,
      mixcolumns: afterMixColumns,
      addroundkey: afterAddRoundKey,
    };
  }, []);

  const currentSpec = OPERATIONS.find((op) => op.id === selectedOp) ?? OPERATIONS[0];

  const { beforeMatrix, afterMatrix, beforeLabel, afterLabel } = useMemo(() => {
    if (selectedOp === 'initial') {
      return {
        beforeMatrix: states.input,
        afterMatrix: states.initial,
        beforeLabel: 'State Awal (Plaintext)',
        afterLabel: 'Hasil Initial AddRoundKey',
      };
    }
    if (selectedOp === 'subbytes') {
      return {
        beforeMatrix: states.initial,
        afterMatrix: states.subbytes,
        beforeLabel: 'Sebelum SubBytes',
        afterLabel: 'Sesudah SubBytes (S-Box)',
      };
    }
    if (selectedOp === 'shiftrows') {
      return {
        beforeMatrix: states.subbytes,
        afterMatrix: states.shiftrows,
        beforeLabel: 'Sebelum ShiftRows (Asal Kolom)',
        afterLabel: 'Sesudah ShiftRows (Bergeser)',
      };
    }
    if (selectedOp === 'mixcolumns') {
      return {
        beforeMatrix: states.shiftrows,
        afterMatrix: states.mixcolumns,
        beforeLabel: 'Sebelum MixColumns',
        afterLabel: 'Sesudah MixColumns',
      };
    }
    return {
      beforeMatrix: states.mixcolumns,
      afterMatrix: states.addroundkey,
      beforeLabel: 'Sebelum AddRoundKey',
      afterLabel: 'Sesudah AddRoundKey (XOR)',
    };
  }, [selectedOp, states]);

  const leftMatrix = mode === 'encrypt' ? beforeMatrix : afterMatrix;
  const rightMatrix = mode === 'encrypt' ? afterMatrix : beforeMatrix;

  const getHighlightMode = (side: 'left' | 'right') => {
    if (selectedOp === 'shiftrows') return 'shiftPattern' as const;
    if (selectedOp === 'subbytes') return 'single' as const;
    if (selectedOp === 'mixcolumns') return 'col' as const;
    return side === 'left' ? ('all' as const) : ('changed' as const);
  };

  return (
    <div className="rounded-2xl bg-[#101A2B] border border-slate-800 p-5 sm:p-6 space-y-5">
      {/* Control Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div className="flex flex-wrap items-center gap-2">
          {OPERATIONS.map((op) => {
            const active = selectedOp === op.id;
            return (
              <button
                key={op.id}
                type="button"
                onClick={() => setSelectedOp(op.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#3B82F6] text-white'
                    : 'bg-[#162338] text-[#94A3B8] hover:text-[#F8FAFC] border border-slate-700/80'
                }`}
              >
                {mode === 'encrypt' ? op.label : op.inverseLabel}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div className="inline-flex rounded-lg bg-[#080D19] p-1 border border-slate-800">
            <button
              type="button"
              onClick={() => setMode('encrypt')}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                mode === 'encrypt'
                  ? 'bg-[#162338] text-[#22D3EE]'
                  : 'text-[#94A3B8] hover:text-[#F8FAFC]'
              }`}
            >
              Enkripsi
            </button>
            <button
              type="button"
              onClick={() => setMode('decrypt')}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                mode === 'decrypt'
                  ? 'bg-[#162338] text-[#22D3EE]'
                  : 'text-[#94A3B8] hover:text-[#F8FAFC]'
              }`}
            >
              Dekripsi (Invers)
            </button>
          </div>

          <button
            type="button"
            onClick={() => setSelectedOp('initial')}
            aria-label="Reset ke tahap awal"
            className="w-8 h-8 rounded-lg border border-slate-800 bg-[#080D19] flex items-center justify-center text-[#94A3B8] hover:text-[#F8FAFC] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* State Transformation Visual */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-4 rounded-xl bg-[#080D19]/60 border border-slate-800/80 p-4">
          <AESStateMatrix
            matrix={leftMatrix}
            title={mode === 'encrypt' ? beforeLabel : 'Sebelum Invers'}
            subtitle="4 × 4 Kotak"
            highlightMode={getHighlightMode('left')}
            activeCell={{ row: 0, col: 0 }}
            activeCol={0}
            shiftApplied={mode === 'decrypt'}
            accentColor="blue"
          />
        </div>

        <div className="lg:col-span-4 space-y-3 px-1">
          <div className="text-xs font-medium text-[#22D3EE]">
            {mode === 'encrypt' ? currentSpec.simpleTitle : currentSpec.inverseLabel}
          </div>
          <p className="text-sm font-medium text-[#F8FAFC] leading-relaxed">
            {currentSpec.analogy}
          </p>
          <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
            {mode === 'encrypt' ? currentSpec.description : currentSpec.inverseDescription}
          </p>
          <div className="text-xs text-[#22D3EE] bg-[#080D19] border border-slate-800 rounded-lg px-3 py-2.5 leading-relaxed">
            <strong className="text-[#F8FAFC]">Fokus Visual:</strong>{' '}
            {selectedOp === 'subbytes' && mode === 'encrypt'
              ? `Kotak [B1·K1] bernilai ${toHex(leftMatrix[0][0])} ditukar tabel S-Box menjadi ${toHex(rightMatrix[0][0])}.`
              : currentSpec.pointerText}
          </div>
        </div>

        <div className="lg:col-span-4 rounded-xl bg-[#080D19]/60 border border-[#22D3EE]/30 p-4">
          <AESStateMatrix
            matrix={rightMatrix}
            previousMatrix={leftMatrix}
            title={mode === 'encrypt' ? afterLabel : 'State Dipulihkan'}
            subtitle="4 × 4 Kotak"
            highlightMode={getHighlightMode('right')}
            activeCell={{ row: 0, col: 0 }}
            activeCol={0}
            shiftApplied={mode === 'encrypt'}
            accentColor="cyan"
          />
        </div>
      </div>
    </div>
  );
}
