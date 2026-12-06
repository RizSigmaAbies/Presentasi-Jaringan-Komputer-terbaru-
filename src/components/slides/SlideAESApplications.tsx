import { ArrowRight, Globe, HardDrive, Laptop, Lock, MessageSquare, Router, Server, Shield, Wifi } from 'lucide-react';
import { useState } from 'react';

const ECOSYSTEM_NODES = [
  {
    id: 'laptop',
    label: 'Laptop Pengguna',
    layer: 'Penyimpanan Data & Aplikasi',
    icon: Laptop,
    detail:
      'Data lokal pada disk dapat diamankan memakai enkripsi perangkat seperti BitLocker atau FileVault, sementara aplikasi pesan dapat mengenkripsi isi pesan.',
  },
  {
    id: 'router',
    label: 'Wi-Fi Router',
    layer: 'Keamanan Nirkabel (WPA2 / WPA3)',
    icon: Router,
    detail:
      'Lalu lintas udara antara laptop dan access point Wi-Fi dapat dilindungi oleh protokol WPA2 atau beberapa konfigurasi WPA3 yang memanfaatkan AES.',
  },
  {
    id: 'internet',
    label: 'Jaringan Internet / VPN',
    layer: 'Terowongan VPN (IPsec / OpenVPN)',
    icon: Globe,
    detail:
      'Saat melewati jaringan publik, protokol VPN seperti IPsec dan OpenVPN dapat membungkus paket data dengan enkripsi AES.',
  },
  {
    id: 'server',
    label: 'Server Tujuan',
    layer: 'Koneksi HTTPS / TLS',
    icon: Server,
    detail:
      'Komunikasi antara browser dan server perbankan dilindungi oleh TLS/HTTPS yang dapat memilih AES (misalnya AES-GCM) sebagai cipher suite.',
  },
];

const APPLICATIONS = [
  {
    icon: Wifi,
    title: 'Wi-Fi',
    desc: 'Digunakan dalam mekanisme keamanan jaringan nirkabel seperti WPA2 dan beberapa konfigurasi WPA3.',
  },
  {
    icon: Lock,
    title: 'HTTPS & TLS',
    desc: 'Dapat digunakan sebagai algoritma enkripsi dalam koneksi TLS untuk melindungi komunikasi browser dan server.',
  },
  {
    icon: Shield,
    title: 'VPN',
    desc: 'Dapat digunakan dalam protokol VPN seperti IPsec dan konfigurasi OpenVPN.',
  },
  {
    icon: HardDrive,
    title: 'Penyimpanan Data',
    desc: 'Digunakan dalam teknologi enkripsi perangkat seperti BitLocker dan FileVault.',
  },
  {
    icon: MessageSquare,
    title: 'Aplikasi Pesan',
    desc: 'Dapat digunakan sebagai bagian dari sistem enkripsi pada aplikasi komunikasi tertentu.',
  },
];

export function SlideAESApplications() {
  const [selectedNodeId, setSelectedNodeId] = useState<string>('router');
  const activeNode =
    ECOSYSTEM_NODES.find((n) => n.id === selectedNodeId) ?? ECOSYSTEM_NODES[1];

  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <p className="text-sm font-medium text-[#22D3EE]">Penerapan Nyata · Materi 09</p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F8FAFC] tracking-tight">
          Contoh Penerapan AES dalam Keamanan Data dan Jaringan Komputer
        </h2>
      </div>

      {/* Interactive Ecosystem Visual: Laptop -> Wi-Fi Router -> Internet -> Server */}
      <div className="rounded-2xl bg-[#101A2B] border border-slate-800 p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h3 className="font-display text-base font-semibold text-[#F8FAFC]">
            Studi Kasus: Membuka Situs Perbankan lewat Wi-Fi Kampus
          </h3>
          <span className="text-xs text-[#94A3B8]">
            Klik setiap node jalur jaringan untuk melihat lapisan perlindungannya
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-7 gap-2 items-center">
          {ECOSYSTEM_NODES.map((node, index) => {
            const Icon = node.icon;
            const isActive = node.id === selectedNodeId;
            return (
              <div key={node.id} className="contents">
                <button
                  type="button"
                  onClick={() => setSelectedNodeId(node.id)}
                  className={`sm:col-span-1 rounded-xl border p-3.5 text-center transition-all flex flex-col items-center gap-2 cursor-pointer ${
                    isActive
                      ? 'bg-[#162338] border-[#22D3EE] shadow-md shadow-[#22D3EE]/10'
                      : 'bg-[#080D19]/70 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <Icon
                    className={`w-6 h-6 ${isActive ? 'text-[#22D3EE]' : 'text-[#3B82F6]'}`}
                  />
                  <span className="text-xs font-semibold text-[#F8FAFC] leading-tight">
                    {node.label}
                  </span>
                </button>
                {index < ECOSYSTEM_NODES.length - 1 && (
                  <div className="hidden sm:flex justify-center">
                    <ArrowRight className="w-4 h-4 text-[#3B82F6]" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="rounded-xl bg-[#162338]/70 border border-slate-800 px-4 py-3.5 space-y-1">
          <div className="text-xs font-medium text-[#22D3EE]">
            {activeNode.label} · {activeNode.layer}
          </div>
          <p className="text-sm text-[#F8FAFC]/90 leading-relaxed">{activeNode.detail}</p>
        </div>

        <p className="text-xs text-[#94A3B8] leading-relaxed">
          <strong className="text-[#F8FAFC]">Catatan:</strong> Koneksi perbankan lewat Wi-Fi kampus dapat dilindungi oleh enkripsi pada lapisan Wi-Fi sekaligus lapisan HTTPS/TLS. Setiap teknologi memiliki implementasi dan pilihan algoritma masing-masing (misalnya ada yang juga memakai ChaCha20), sehingga tidak semua koneksi selalu memakai AES.
        </p>
      </div>

      {/* 5 Application Areas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
        {APPLICATIONS.map((app) => {
          const Icon = app.icon;
          return (
            <div
              key={app.title}
              className="rounded-xl bg-[#101A2B] border border-slate-800/90 p-4 space-y-2"
            >
              <div className="flex items-center gap-2 text-[#22D3EE]">
                <Icon className="w-4 h-4 shrink-0" />
                <h4 className="font-display text-sm font-semibold text-[#F8FAFC]">
                  {app.title}
                </h4>
              </div>
              <p className="text-xs text-[#94A3B8] leading-relaxed">{app.desc}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
