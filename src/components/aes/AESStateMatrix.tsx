import { motion } from 'motion/react';
import { Matrix4x4, toHex } from '../../utils/aesMath';

interface AESStateMatrixProps {
  matrix: Matrix4x4;
  previousMatrix?: Matrix4x4;
  labelMatrix?: string[][];
  title?: string;
  subtitle?: string;
  highlightMode?: 'all' | 'row' | 'col' | 'changed' | 'single' | 'shiftPattern';
  activeRow?: number | null;
  activeCol?: number | null;
  activeCell?: { row: number; col: number } | null;
  shiftApplied?: boolean;
  accentColor?: 'blue' | 'cyan';
}

const COLUMN_COLOR_CLASSES = [
  'bg-[#3B82F6]/20 border-[#3B82F6]/70 text-[#F8FAFC]',
  'bg-[#22D3EE]/15 border-[#22D3EE]/70 text-[#F8FAFC]',
  'bg-emerald-500/15 border-emerald-400/70 text-[#F8FAFC]',
  'bg-amber-500/15 border-amber-400/70 text-[#F8FAFC]',
];

export function AESStateMatrix({
  matrix,
  previousMatrix,
  labelMatrix,
  title,
  subtitle,
  highlightMode = 'changed',
  activeRow = null,
  activeCol = null,
  activeCell = null,
  shiftApplied = false,
  accentColor = 'cyan',
}: AESStateMatrixProps) {
  const rowShiftIndicators = ['Tetap', 'Geser ←1', 'Geser ←2', 'Geser ←3'];

  return (
    <div className="space-y-3">
      {(title || subtitle) && (
        <div className="flex items-baseline justify-between gap-2">
          {title && (
            <h4 className="font-display text-sm font-semibold text-[#F8FAFC]">{title}</h4>
          )}
          {subtitle && (
            <span className="font-mono text-[11px] text-[#94A3B8]">{subtitle}</span>
          )}
        </div>
      )}

      <div className="grid grid-cols-4 gap-2">
        {matrix.map((row, rIdx) =>
          row.map((val, cIdx) => {
            const changed =
              previousMatrix !== undefined && previousMatrix[rIdx]?.[cIdx] !== val;

            const isRowActive = highlightMode === 'row' && activeRow === rIdx;
            const isColActive = highlightMode === 'col' && activeCol === cIdx;
            const isChangedHighlight = highlightMode === 'changed' && changed;
            const isSingleActive =
              highlightMode === 'single' &&
              activeCell?.row === rIdx &&
              activeCell?.col === cIdx;

            let cellClasses = 'bg-[#080D19] border-slate-800 text-[#F8FAFC]';

            if (highlightMode === 'shiftPattern') {
              // Track original column color so ShiftRows movement is unmistakable
              const originCol = shiftApplied ? (cIdx + rIdx) % 4 : cIdx;
              cellClasses = COLUMN_COLOR_CLASSES[originCol];
            } else if (isSingleActive) {
              cellClasses = 'bg-[#22D3EE]/25 border-[#22D3EE] ring-2 ring-[#22D3EE]/40 text-[#F8FAFC]';
            } else if (isRowActive || isColActive || isChangedHighlight) {
              cellClasses =
                accentColor === 'blue'
                  ? 'bg-[#3B82F6]/20 border-[#3B82F6] text-[#F8FAFC]'
                  : 'bg-[#22D3EE]/15 border-[#22D3EE] text-[#F8FAFC]';
            } else if (highlightMode === 'all') {
              cellClasses = 'bg-[#162338] border-[#3B82F6]/50 text-[#F8FAFC]';
            }

            const charLabel = labelMatrix?.[rIdx]?.[cIdx];

            return (
              <motion.div
                key={`${rIdx}-${cIdx}-${val}`}
                initial={{ opacity: 0.7, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.18 }}
                className={`relative rounded-lg border px-2 py-2 text-center transition-colors ${cellClasses}`}
              >
                <span className="block font-mono text-sm font-semibold tabular-nums">
                  {toHex(val)}
                </span>
                <span className="block font-mono text-[10px] text-[#94A3B8] mt-0.5 tabular-nums">
                  {charLabel ? `'${charLabel}'` : `B${rIdx + 1}·K${cIdx + 1}`}
                </span>
                {highlightMode === 'shiftPattern' && shiftApplied && cIdx === 3 && (
                  <span className="absolute -right-1 -top-2 font-mono text-[9px] px-1.5 py-0.5 rounded bg-[#080D19] border border-slate-700 text-[#22D3EE]">
                    {rowShiftIndicators[rIdx]}
                  </span>
                )}
              </motion.div>
            );
          })
        )}
      </div>
    </div>
  );
}
