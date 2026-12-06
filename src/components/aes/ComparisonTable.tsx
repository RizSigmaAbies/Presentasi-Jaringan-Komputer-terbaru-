import { AES_KEY_VARIANTS } from '../../data/presentationData';

export function ComparisonTable() {
  return (
    <div className="rounded-2xl bg-[#101A2B] border border-slate-800 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-800 bg-[#162338]/80 text-xs font-medium text-[#22D3EE]">
              <th className="py-3.5 px-5">Varian</th>
              <th className="py-3.5 px-5">Panjang Kunci</th>
              <th className="py-3.5 px-5">Ukuran Blok</th>
              <th className="py-3.5 px-5">Jumlah Round</th>
              <th className="py-3.5 px-5">Ruang Kemungkinan Kunci</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/80 text-sm">
            {AES_KEY_VARIANTS.map((item) => (
              <tr key={item.variant} className="hover:bg-[#162338]/40 transition-colors">
                <td className="py-3.5 px-5 font-display font-semibold text-[#F8FAFC]">
                  {item.variant}
                </td>
                <td className="py-3.5 px-5 font-mono text-[#F8FAFC] tabular-nums">
                  {item.keyLengthBits} bit ({item.keyLengthWords} byte)
                </td>
                <td className="py-3.5 px-5 font-mono text-[#94A3B8] tabular-nums">
                  {item.blockSizeBits} bit
                </td>
                <td className="py-3.5 px-5 font-mono text-[#22D3EE] tabular-nums font-semibold">
                  {item.rounds} putaran
                </td>
                <td className="py-3.5 px-5 font-mono text-xs text-[#94A3B8] tabular-nums">
                  {item.bruteForceSpace}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
