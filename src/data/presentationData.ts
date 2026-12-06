export interface SlideMeta {
  id: string;
  slideLabel: string;
  title: string;
  section: string;
  shortTitle: string;
}

export const PRESENTATION_SLIDES: SlideMeta[] = [
  {
    id: 'opening',
    slideLabel: 'Slide 01',
    title: 'Konsep Kunci Privat dan Algoritma AES',
    shortTitle: 'Pembukaan',
    section: 'Bagian 01 · Pengantar',
  },
  {
    id: 'agenda',
    slideLabel: 'Slide 02',
    title: 'Perjalanan Memahami Keamanan Data',
    shortTitle: 'Agenda Materi',
    section: 'Bagian 01 · Pengantar',
  },
  {
    id: 'basic-terms',
    slideLabel: 'Slide 03',
    title: 'Mengenal Istilah Dasar Kriptografi',
    shortTitle: 'Istilah Dasar',
    section: 'Bagian 02 · Kriptografi Dasar',
  },
  {
    id: 'secret-key',
    slideLabel: 'Slide 04',
    title: 'Pengertian Kunci Privat (Private Key)',
    shortTitle: 'Pengertian Kunci Privat',
    section: 'Bagian 02 · Kriptografi Dasar',
  },
  {
    id: 'key-roles',
    slideLabel: 'Slide 05',
    title: 'Fungsi dan Peran Kunci Privat dalam Kriptografi',
    shortTitle: 'Fungsi & Peran Kunci Privat',
    section: 'Bagian 02 · Kriptografi Dasar',
  },
  {
    id: 'symmetric-principle',
    slideLabel: 'Slide 06',
    title: 'Prinsip Kerja Kriptografi Simetris',
    shortTitle: 'Prinsip Kriptografi Simetris',
    section: 'Bagian 02 · Kriptografi Dasar',
  },
  {
    id: 'mid-quiz',
    slideLabel: 'Kuis',
    title: 'Seberapa Paham Kamu Sejauh Ini?',
    shortTitle: 'Kuis Interaktif',
    section: 'Evaluasi Tengah Presentasi',
  },
  {
    id: 'aes-history',
    slideLabel: 'Slide 07',
    title: 'Pengertian dan Sejarah Algoritma AES (Advanced Encryption Standard)',
    shortTitle: 'Pengertian & Sejarah AES',
    section: 'Bagian 03 · Mengenal AES',
  },
  {
    id: 'aes-structure',
    slideLabel: 'Slide 08',
    title: 'Struktur dan Cara Kerja Algoritma AES',
    shortTitle: 'Struktur & Cara Kerja AES',
    section: 'Bagian 03 · Mengenal AES',
  },
  {
    id: 'aes-operations',
    slideLabel: 'Slide 09',
    title: 'Tahapan Proses Enkripsi dan Dekripsi AES',
    shortTitle: 'Tahapan Enkripsi & Dekripsi',
    section: 'Bagian 03 · Mengenal AES',
  },
  {
    id: 'aes-key-sizes',
    slideLabel: 'Slide 10',
    title: 'Jenis Ukuran Kunci AES (128-bit, 192-bit, dan 256-bit)',
    shortTitle: 'Jenis Ukuran Kunci AES',
    section: 'Bagian 03 · Mengenal AES',
  },
  {
    id: 'aes-pros-cons',
    slideLabel: 'Slide 11',
    title: 'Kelebihan dan Kekurangan Algoritma AES',
    shortTitle: 'Kelebihan & Kekurangan AES',
    section: 'Bagian 04 · Evaluasi & Penerapan',
  },
  {
    id: 'aes-applications',
    slideLabel: 'Slide 12',
    title: 'Contoh Penerapan AES dalam Keamanan Data dan Jaringan Komputer',
    shortTitle: 'Penerapan AES',
    section: 'Bagian 04 · Evaluasi & Penerapan',
  },
  {
    id: 'conclusion',
    slideLabel: 'Slide 13',
    title: 'Apa yang Kita Pelajari Hari Ini?',
    shortTitle: 'Kesimpulan',
    section: 'Bagian 05 · Penutup',
  },
  {
    id: 'thank-you',
    slideLabel: 'Slide 14',
    title: 'Terima Kasih',
    shortTitle: 'Tanya Jawab',
    section: 'Bagian 05 · Penutup',
  },
];

export interface QuizQuestionData {
  id: number;
  question: string;
  options: {
    label: 'A' | 'B' | 'C' | 'D';
    text: string;
  }[];
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  explanation: string;
}

export const QUIZ_QUESTIONS: QuizQuestionData[] = [
  {
    id: 1,
    question:
      'Jika dua orang ingin saling bertukar pesan menggunakan kriptografi simetris, apa yang harus mereka miliki?',
    options: [
      { label: 'A', text: 'Kunci rahasia yang sama.' },
      { label: 'B', text: 'Komputer dengan merek yang sama.' },
      { label: 'C', text: 'Jaringan internet yang berbeda.' },
      { label: 'D', text: 'Password akun media sosial.' },
    ],
    correctAnswer: 'A',
    explanation:
      'Kriptografi simetris menggunakan satu kunci rahasia yang sama untuk proses enkripsi dan dekripsi.',
  },
  {
    id: 2,
    question: 'Apa yang terjadi ketika pesan berhasil dienkripsi?',
    options: [
      { label: 'A', text: 'Pesan otomatis terhapus.' },
      { label: 'B', text: 'Pesan berubah menjadi ciphertext.' },
      { label: 'C', text: 'Pesan langsung terkirim ke semua orang.' },
      { label: 'D', text: 'Pesan berubah menjadi gambar.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Enkripsi mengubah plaintext menjadi ciphertext agar isi pesan tidak dapat dipahami secara langsung oleh pihak yang tidak memiliki kunci yang sesuai.',
  },
  {
    id: 3,
    question:
      'Menurut kalian, mana yang seharusnya dijaga kerahasiaannya dalam sistem AES?',
    options: [
      { label: 'A', text: 'Algoritma AES.' },
      { label: 'B', text: 'Nama pembuat AES.' },
      { label: 'C', text: 'Kunci privat (Secret Key).' },
      { label: 'D', text: 'Ukuran layar komputer.' },
    ],
    correctAnswer: 'C',
    explanation:
      'Algoritma AES merupakan standar yang diketahui publik. Keamanan penggunaannya bergantung pada pengelolaan kunci rahasia yang benar.',
  },
];

export interface AESKeyVariant {
  variant: string;
  keyLengthBits: number;
  keyLengthWords: number;
  blockSizeBits: number;
  rounds: number;
  summary: string;
  bruteForceSpace: string;
}

export const AES_KEY_VARIANTS: AESKeyVariant[] = [
  {
    variant: 'AES-128',
    keyLengthBits: 128,
    keyLengthWords: 16,
    blockSizeBits: 128,
    rounds: 10,
    summary: 'Cepat, efisien di perangkat ringan maupun server, dan sangat kuat untuk kebutuhan modern.',
    bruteForceSpace: '2^128 kemungkinan kunci',
  },
  {
    variant: 'AES-192',
    keyLengthBits: 192,
    keyLengthWords: 24,
    blockSizeBits: 128,
    rounds: 12,
    summary: 'Menambah panjang kunci dan jumlah putaran menjadi 12 untuk margin keamanan ekstra.',
    bruteForceSpace: '2^192 kemungkinan kunci',
  },
  {
    variant: 'AES-256',
    keyLengthBits: 256,
    keyLengthWords: 32,
    blockSizeBits: 128,
    rounds: 14,
    summary: 'Pilihan utama untuk data sensitif berjangka panjang, arsip pemerintah, dan protokol keuangan.',
    bruteForceSpace: '2^256 kemungkinan kunci',
  },
];
