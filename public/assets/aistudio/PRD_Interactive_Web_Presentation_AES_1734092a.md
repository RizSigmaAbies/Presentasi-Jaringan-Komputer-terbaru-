# PRD --- Interactive Web Presentation

## Konsep Kunci Rahasia dan Algoritma AES

**Platform pengembangan:** Google AI Studio\
**Jenis produk:** Interactive Educational Presentation Website\
**Bahasa:** Bahasa Indonesia\
**Target audiens:** Mahasiswa Semester 1 --- Mata Kuliah Jaringan
Komputer\
**Estimasi durasi presentasi:** 15--20 menit

------------------------------------------------------------------------

# 1. Project Overview

Buat sebuah website presentasi edukatif dan interaktif yang membahas
materi **"Konsep Kunci Privat dan Algoritma AES"** untuk mata kuliah
Jaringan Komputer.

Website ini digunakan sebagai pengganti PowerPoint konvensional.
Penyajian materi harus sistematis, visual, mudah dipahami mahasiswa
pemula, dan memiliki beberapa interaksi sederhana agar audiens tidak
hanya menjadi penonton pasif.

Materi wajib mencakup sembilan poin berikut:

1.  Pengertian kunci privat (Secret Key).
2.  Fungsi dan peran kunci privat dalam kriptografi.
3.  Prinsip kerja kriptografi simetris.
4.  Pengertian dan sejarah algoritma AES.
5.  Struktur dan cara kerja algoritma AES.
6.  Tahapan proses enkripsi dan dekripsi AES.
7.  Jenis ukuran kunci AES (128-bit, 192-bit, dan 256-bit).
8.  Kelebihan dan kekurangan algoritma AES.
9.  Contoh penerapan AES dalam keamanan data dan jaringan komputer.

**Tujuan utama:** Audiens mampu memahami bagaimana kunci rahasia
bekerja, mengapa AES digunakan, bagaimana proses enkripsi dan dekripsi
berlangsung, serta di mana teknologi tersebut diterapkan dalam kehidupan
sehari-hari.

# 2. Design Direction

Gunakan pendekatan desain **Modern Editorial Technology Presentation**.

Website harus terlihat seperti presentasi teknologi profesional, bukan
dashboard admin atau website artikel biasa.

## Visual Identity

-   Background utama: Dark Navy / Midnight Blue.
-   Warna aksen: Electric Blue dan Cyan.
-   Warna teks utama: Putih.
-   Warna teks sekunder: Abu-abu terang.
-   Gunakan aksen gradient secara terbatas.
-   Gunakan elemen visual berupa garis geometris, grid, node jaringan,
    pola sirkuit, dan ilustrasi enkripsi.

## Rekomendasi Warna

  Elemen                 Warna
  ---------------------- -----------
  Background             `#080D19`
  Secondary Background   `#101A2B`
  Card Background        `#162338`
  Primary Accent         `#3B82F6`
  Secondary Accent       `#22D3EE`
  Main Text              `#F8FAFC`
  Secondary Text         `#94A3B8`

## Typography

-   Heading: Space Grotesk atau Sora.
-   Body: Inter.

## Design Principles

1.  Setiap slide harus memiliki satu fokus pembahasan.
2.  Hindari paragraf terlalu panjang.
3.  Gunakan diagram untuk menjelaskan proses teknis.
4.  Gunakan animasi yang halus dan tidak berlebihan.
5.  Hindari tampilan seperti template presentasi generik.
6.  Jangan menggunakan terlalu banyak card dalam satu slide.
7.  Manfaatkan ruang kosong agar konten mudah dibaca.
8.  Pastikan seluruh teks dapat dibaca dari layar proyektor.

# 3. Website Structure & Presentation Flow

Buat website dengan sistem slide horizontal atau full-screen
presentation.

## Navigasi Utama

-   Tombol Previous dan Next.
-   Keyboard Arrow Left dan Arrow Right.
-   Progress indicator.
-   Nomor slide saat ini.
-   Navigasi daftar materi.
-   Tombol Fullscreen.
-   Tombol untuk memulai presentasi.

Setiap slide memiliki transisi yang smooth, tetapi tetap cepat dan
responsif.

# 4. Section 01 --- Introduction

## Slide 1: Opening

**Judul:**\
"Konsep Kunci Rahasia dan Algoritma AES"

**Subjudul:**\
"Memahami Fondasi Keamanan Data dalam Jaringan Komputer"

Informasi: - Mata Kuliah: Jaringan Komputer - Semester: 1 - Kelompok: 1

**Visual:** Ilustrasi digital berupa gembok bercahaya, aliran data,
jaringan komputer, dan elemen enkripsi.

Tambahkan tombol **"Mulai Presentasi"**.

## Slide 2: Agenda

**Judul:** "Perjalanan Memahami Keamanan Data"

Tampilkan sembilan poin materi yang dikelompokkan menjadi tiga sesi.

### Sesi 1 --- Fondasi Kriptografi

1.  Pengertian Kunci Rahasia.
2.  Fungsi dan Peran Kunci Rahasia.
3.  Prinsip Kriptografi Simetris.

### Sesi 2 --- Mengenal Algoritma AES

4.  Pengertian dan Sejarah AES.
5.  Struktur dan Cara Kerja AES.
6.  Proses Enkripsi dan Dekripsi.
7.  Ukuran Kunci AES.

### Sesi 3 --- Evaluasi dan Penerapan

8.  Kelebihan dan Kekurangan AES.
9.  Penerapan AES dalam Kehidupan Nyata.

Gunakan visual timeline atau roadmap tiga bagian.

# 5. Section 02 --- Basic Cryptography

## Slide 3: Mengenal Istilah Dasar Kriptografi

Jelaskan empat istilah utama:

**Plaintext**\
Data atau pesan asli yang masih bisa dibaca manusia.

**Encryption**\
Proses mengubah plaintext menjadi ciphertext menggunakan algoritma dan
kunci.

**Ciphertext**\
Hasil enkripsi yang tidak dapat dipahami secara langsung tanpa proses
dekripsi yang sesuai.

**Decryption**\
Proses mengembalikan ciphertext menjadi plaintext menggunakan kunci yang
sesuai.

**Visual:** Buat animasi alur:

`Plaintext → Encryption + Key → Ciphertext → Decryption + Key → Plaintext`

## Slide 4: Pengertian Kunci Rahasia (Secret Key)

**Judul:** "Apa Itu Secret Key?"

Jelaskan bahwa Secret Key adalah nilai rahasia berupa rangkaian bit yang
digunakan dalam kriptografi simetris untuk mengenkripsi dan mendekripsi
data.

Poin pembahasan: - Kunci digunakan bersama oleh pihak yang
berkomunikasi. - Kunci menentukan hasil proses enkripsi. - Kunci harus
dijaga kerahasiaannya. - Jika kunci diketahui pihak yang tidak
berwenang, keamanan data yang bergantung pada kunci tersebut dapat
terancam.

**Analogi sederhana:**\
"Secret Key seperti kunci gembok. Algoritma adalah mekanisme gemboknya,
sedangkan kunci rahasia digunakan untuk mengunci dan membuka."

**Catatan terminologi:** Jelaskan bahwa istilah *Private Key* biasanya
digunakan dalam kriptografi asimetris, sedangkan AES menggunakan *Secret
Key* dalam sistem simetris.

**Visual:** Ilustrasi gembok dan satu kunci rahasia yang digunakan oleh
dua pihak.

## Slide 5: Fungsi dan Peran Kunci Rahasia

Jelaskan tiga fungsi utama:

1.  **Confidentiality:** Menjaga kerahasiaan informasi agar tidak mudah
    dibaca pihak lain.
2.  **Encryption and Decryption:** Digunakan dalam proses mengunci dan
    membuka data.
3.  **Key Security:** Kerahasiaan kunci menjadi faktor penting dalam
    keamanan sistem.

Tambahkan **Prinsip Kerckhoffs**:

> Keamanan suatu sistem kriptografi seharusnya bergantung pada
> kerahasiaan kunci, bukan pada kerahasiaan algoritmanya.

**Visual:** Perlihatkan algoritma yang diketahui publik, tetapi kunci
tetap dirahasiakan.

## Slide 6: Prinsip Kerja Kriptografi Simetris

Jelaskan bahwa kriptografi simetris merupakan metode enkripsi yang
menggunakan kunci rahasia yang sama untuk proses enkripsi dan dekripsi.

Buat diagram interaktif:

-   **Pengirim:** Plaintext → Encryption
-   **Kunci:** Secret Key
-   **Jaringan:** Ciphertext
-   **Penerima:** Ciphertext → Decryption → Plaintext

Poin penting: - Proses relatif cepat. - Cocok untuk mengenkripsi data
dalam jumlah besar. - Membutuhkan mekanisme distribusi kunci yang
aman. - Pengirim dan penerima harus memiliki kunci yang sama.

Tambahkan analogi dua orang yang memiliki salinan kunci gembok yang
identik.

# 6. Mid-Presentation Audience Quiz

Buat sesi quiz interaktif setelah Slide 6, sebelum masuk ke pembahasan
AES.

**Judul:** "Seberapa Paham Kamu Sejauh Ini?"\
**Deskripsi:** "Yuk, coba jawab tiga pertanyaan ringan berikut!"

Tujuan: - Mengajak audiens berpartisipasi. - Memastikan konsep dasar
dipahami. - Membuat suasana presentasi lebih hidup. - Tidak memberikan
kesan ujian atau tes formal.

## Quiz 1

**Pertanyaan:**\
"Jika dua orang ingin saling bertukar pesan menggunakan kriptografi
simetris, apa yang harus mereka miliki?"

Pilihan: - A. Kunci rahasia yang sama. - B. Komputer dengan merek yang
sama. - C. Jaringan internet yang berbeda. - D. Password akun media
sosial.

**Jawaban benar:** A.

**Penjelasan:** Kriptografi simetris menggunakan satu kunci rahasia yang
sama untuk enkripsi dan dekripsi.

## Quiz 2

**Pertanyaan:**\
"Apa yang terjadi ketika pesan berhasil dienkripsi?"

Pilihan: - A. Pesan otomatis terhapus. - B. Pesan berubah menjadi
ciphertext. - C. Pesan langsung terkirim ke semua orang. - D. Pesan
berubah menjadi gambar.

**Jawaban benar:** B.

**Penjelasan:** Enkripsi mengubah plaintext menjadi ciphertext agar isi
pesan tidak dapat dipahami secara langsung oleh pihak yang tidak
memiliki kunci yang sesuai.

## Quiz 3

**Pertanyaan:**\
"Menurut kalian, mana yang seharusnya dijaga kerahasiaannya dalam sistem
AES?"

Pilihan: - A. Algoritma AES. - B. Nama pembuat AES. - C. Secret Key. -
D. Ukuran layar komputer.

**Jawaban benar:** C.

**Penjelasan:** Algoritma AES merupakan standar yang diketahui publik.
Keamanan penggunaannya bergantung pada pengelolaan kunci rahasia yang
benar.

## Quiz Interaction Requirements

-   Tampilkan satu pertanyaan dalam satu waktu.
-   Sediakan empat pilihan jawaban dalam bentuk tombol.
-   Ketika audiens memilih jawaban, tampilkan feedback.
-   Jawaban benar: tampilkan indikator hijau dan penjelasan singkat.
-   Jawaban salah: tampilkan indikator koreksi dengan penjelasan yang
    ramah.
-   Sediakan tombol "Lanjut ke Pertanyaan Berikutnya".
-   Setelah tiga pertanyaan, tampilkan pesan:\
    "Bagus! Sekarang kita masuk ke inti pembahasan, yaitu Algoritma
    AES."
-   Jangan menggunakan timer atau batas waktu.
-   Jangan mempermalukan audiens jika jawabannya salah.
-   Tidak perlu menyimpan nama atau data pribadi peserta.
-   Quiz dapat dilewati melalui tombol "Lewati Quiz".

# 7. Section 03 --- Introduction to AES

## Slide 7: Pengertian dan Sejarah AES

**Judul:** "Advanced Encryption Standard (AES)"

Jelaskan bahwa AES merupakan algoritma enkripsi simetris berbasis *block
cipher* yang memproses data menggunakan ukuran blok tetap 128 bit atau
16 byte.

### Sejarah

-   **1977:** DES ditetapkan sebagai standar enkripsi.
-   **2000:** Algoritma Rijndael karya Joan Daemen dan Vincent Rijmen
    dipilih NIST.
-   **2001:** AES resmi ditetapkan melalui standar FIPS 197.

Poin penting: - AES dikembangkan dari algoritma Rijndael. - AES
menggantikan DES yang memiliki ukuran kunci relatif pendek. - AES
digunakan secara luas dalam sistem keamanan digital.

**Visual:** Timeline sejarah AES dengan ilustrasi perubahan dari DES
menuju AES.

## Slide 8: Struktur dan Cara Kerja AES

**Judul:** "Bagaimana AES Mengolah Data?"

Jelaskan tiga komponen:

**1. Block Size**\
AES memproses data dalam blok berukuran 128 bit atau 16 byte.

**2. State Matrix**\
Setiap blok data disusun ke dalam matriks 4 × 4 yang terdiri dari 16
byte.

**3. Key Expansion**\
Kunci awal dikembangkan menjadi beberapa *Round Key* yang digunakan
dalam setiap putaran.

**Visual wajib:** Tampilkan matriks State 4 × 4 dengan 16 kotak. Gunakan
contoh nilai hexadecimal sederhana.

Tambahkan animasi: - Byte masuk ke matriks. - Byte disusun menjadi 4
baris dan 4 kolom. - Round Key ditampilkan sebagai kunci untuk setiap
putaran.

**Catatan teknis:** AES memiliki ukuran blok tetap 128 bit. Penambahan
padding bergantung pada mode operasi yang digunakan. Contohnya, CBC
biasanya memerlukan padding, sedangkan GCM tidak memerlukan padding
seperti CBC.

## Slide 9: Tahapan Enkripsi dan Dekripsi AES

**Judul:** "Empat Operasi Utama AES"

Jelaskan empat operasi:

**1. SubBytes**\
Mengganti setiap byte menggunakan tabel substitusi S-Box.

**2. ShiftRows**\
Menggeser posisi byte pada setiap baris dengan pola tertentu.

**3. MixColumns**\
Mencampur nilai byte pada setiap kolom menggunakan operasi matematika.

**4. AddRoundKey**\
Menggabungkan State dengan Round Key menggunakan operasi XOR.

Tambahkan tahapan awal: **Initial AddRoundKey** dilakukan sebelum
putaran utama pertama.

### Struktur Proses Enkripsi

`Initial AddRoundKey → Putaran Utama → Putaran Terakhir`

Pada putaran utama, operasi yang dilakukan adalah:

`SubBytes → ShiftRows → MixColumns → AddRoundKey`

Pada putaran terakhir:

`SubBytes → ShiftRows → AddRoundKey`

**MixColumns tidak dilakukan pada putaran terakhir.**

### Proses Dekripsi

Dekripsi menggunakan operasi invers, yaitu: - InvSubBytes. -
InvShiftRows. - InvMixColumns. - AddRoundKey dengan urutan Round Key
yang sesuai dan terbalik.

**Visual wajib:** Buat diagram animasi State Matrix yang berubah pada
setiap tahap.

Berikan tombol: - SubBytes - ShiftRows - MixColumns - AddRoundKey

Ketika tombol dipilih, tampilkan penjelasan dan ilustrasi perubahan yang
terjadi.

Pastikan diagram merupakan visualisasi konseptual yang benar, bukan
sekadar animasi acak.

## Slide 10: Jenis Ukuran Kunci AES

**Judul:** "Perbedaan AES-128, AES-192, dan AES-256"

Buat tabel perbandingan:

  Varian      Panjang Kunci   Ukuran Blok   Jumlah Round
  --------- --------------- ------------- --------------
  AES-128           128 bit       128 bit             10
  AES-192           192 bit       128 bit             12
  AES-256           256 bit       128 bit             14

Jelaskan: - Semua varian AES menggunakan ukuran blok 128 bit. -
Perbedaannya terletak pada panjang kunci dan jumlah round. - Kunci yang
lebih panjang memberikan ruang pencarian brute-force yang lebih besar. -
AES-128 dan AES-256 sama-sama merupakan pilihan yang kuat jika
diimplementasikan dengan benar.

**Visual:** Buat tiga kartu perbandingan ukuran kunci dengan jumlah
putaran.

# 8. Section 04 --- Advantages and Applications

## Slide 11: Kelebihan dan Kekurangan AES

Bagi slide menjadi dua bagian.

### Kelebihan

1.  Memiliki performa enkripsi yang cepat.
2.  Standar terbuka dan telah diuji secara luas.
3.  Mendukung panjang kunci 128, 192, dan 256 bit.
4.  Didukung akselerasi perangkat keras pada banyak prosesor modern.

### Kekurangan dan Tantangan

1.  Membutuhkan distribusi kunci yang aman.
2.  Penggunaan mode operasi yang salah dapat mengurangi keamanan.
3.  Pengelolaan kunci yang buruk dapat membahayakan data.
4.  AES sendiri tidak otomatis menyediakan autentikasi untuk semua mode
    penggunaannya.

Berikan contoh: - ECB dapat memperlihatkan pola data yang sama. -
AES-GCM merupakan pilihan yang menyediakan enkripsi sekaligus
autentikasi. - CBC membutuhkan mekanisme autentikasi tambahan yang
tepat.

Jangan menggunakan klaim bahwa AES tidak mungkin ditembus. Gunakan
penjelasan bahwa serangan brute-force terhadap panjang kunci AES standar
tidak praktis dengan teknologi komputasi saat ini.

**Visual:** Perbandingan kelebihan dan tantangan AES menggunakan layout
dua kolom.

## Slide 12: Penerapan AES dalam Kehidupan Nyata

**Judul:** "Di Mana AES Digunakan?"

Jelaskan beberapa penerapan:

**1. Wi-Fi**\
AES digunakan dalam mekanisme keamanan jaringan nirkabel seperti WPA2
dan beberapa konfigurasi WPA3.

**2. HTTPS dan TLS**\
AES dapat digunakan sebagai algoritma enkripsi dalam koneksi TLS untuk
melindungi komunikasi browser dan server.

**3. VPN**\
AES dapat digunakan dalam protokol VPN seperti IPsec dan konfigurasi
OpenVPN.

**4. Penyimpanan Data**\
AES digunakan dalam teknologi enkripsi perangkat seperti BitLocker dan
FileVault.

**5. Aplikasi Pesan**\
AES dapat digunakan sebagai bagian dari sistem enkripsi pada aplikasi
komunikasi tertentu.

### Studi Kasus

"Ketika seseorang membuka situs perbankan melalui Wi-Fi kampus,
koneksinya dapat dilindungi oleh enkripsi pada lapisan Wi-Fi dan lapisan
HTTPS/TLS."

Jelaskan bahwa setiap teknologi memiliki implementasi dan pilihan
algoritma masing-masing. Jangan menyatakan semua aplikasi atau koneksi
selalu menggunakan AES.

**Visual:** Buat ilustrasi ekosistem:

`Laptop → Wi-Fi Router → Internet → Server`

Tampilkan lapisan keamanan yang dapat menggunakan AES.

# 9. Section 05 --- Conclusion

## Slide 13: Kesimpulan

**Judul:** "Apa yang Kita Pelajari Hari Ini?"

Tampilkan tiga kesimpulan utama:

**01 --- Kunci Rahasia**\
Merupakan komponen penting dalam kriptografi simetris dan harus dijaga
kerahasiaannya.

**02 --- Kriptografi Simetris**\
Menggunakan kunci rahasia yang sama untuk proses enkripsi dan dekripsi.

**03 --- Algoritma AES**\
Merupakan standar enkripsi yang menggunakan blok 128 bit, matriks State
4 × 4, dan tiga pilihan panjang kunci.

Tambahkan kalimat penutup:

> Keamanan data bukan hanya tentang bagaimana data dienkripsi, tetapi
> juga bagaimana kunci rahasia dikelola.

## Slide 14: Thank You

**Judul:** "Terima Kasih"\
**Subjudul:** "Questions & Discussion"

Tambahkan teks:

"Apakah ada yang ingin ditanyakan?"

**Visual:** Background gelap dengan ilustrasi jaringan digital dan
gembok.

# 10. Interactive Features

Selain quiz, implementasikan fitur berikut.

## Presentation Navigation

-   Next / Previous.
-   Keyboard navigation.
-   Progress bar.
-   Slide counter.
-   Overview seluruh slide.
-   Fullscreen mode.

## Interactive AES Visualization

-   State Matrix 4 × 4.
-   Visualisasi perubahan setiap operasi AES.
-   Tombol untuk berpindah tahap.
-   Penjelasan singkat di setiap tahap.

## Audience Engagement

-   Quiz tiga pertanyaan di tengah presentasi.
-   Feedback langsung.
-   Tampilan hasil akhir quiz.
-   Tombol skip quiz.

## Responsive Design

Website harus tetap nyaman digunakan di: - Desktop. - Laptop. - Tablet.

Prioritaskan tampilan desktop dan laptop karena website akan digunakan
melalui proyektor saat presentasi.

# 11. Technical Requirements

Gunakan teknologi berikut:

-   React.
-   TypeScript.
-   Tailwind CSS.
-   Lucide React untuk ikon.
-   Framer Motion atau animasi CSS untuk transisi.
-   Komponen modular agar mudah dikembangkan.

Pastikan: - Website berjalan tanpa backend. - Tidak memerlukan login. -
Tidak membutuhkan database. - Quiz berjalan menggunakan state lokal. -
Seluruh konten utama tersedia secara langsung. - Tidak menggunakan API
eksternal untuk menampilkan materi. - Semua tombol berfungsi. - Tidak
ada placeholder atau tombol yang hanya bersifat dekoratif.

Buat struktur komponen yang rapi dan mudah diperbaiki.

### Contoh Komponen

-   PresentationLayout.
-   SlideContainer.
-   NavigationControls.
-   ProgressIndicator.
-   QuizSection.
-   QuizQuestion.
-   AESStateMatrix.
-   AESOperationVisualizer.
-   ComparisonTable.
-   ConclusionSlide.

# 12. User Experience Requirements

Website harus memiliki pengalaman seperti sedang menggunakan aplikasi
presentasi modern.

Ketentuan: 1. Satu slide hanya menampilkan satu fokus materi. 2. Konten
tidak boleh terlalu padat. 3. Gunakan bahasa Indonesia yang sederhana
dan natural. 4. Istilah teknis tetap menggunakan bahasa Inggris jika
memang merupakan istilah standar. 5. Setiap istilah teknis harus
memiliki penjelasan singkat. 6. Gunakan analogi sehari-hari untuk konsep
yang sulit. 7. Transisi antarslide harus konsisten. 8. Jangan membuat
audiens harus membaca paragraf panjang. 9. Materi tambahan dapat
ditampilkan melalui tombol atau interaksi. 10. Pastikan teks tidak
terpotong pada ukuran layar presentasi.

# 13. Presentation Quality & Acceptance Criteria

Website dianggap selesai apabila:

-   [ ] Seluruh sembilan poin materi tercakup.
-   [ ] Materi sesuai dengan konsep kriptografi dan standar AES.
-   [ ] Istilah Secret Key dan Private Key tidak tertukar.
-   [ ] Struktur State Matrix 4 × 4 ditampilkan dengan benar.
-   [ ] Initial AddRoundKey dijelaskan.
-   [ ] Perbedaan AES-128, AES-192, dan AES-256 benar.
-   [ ] Penjelasan mode operasi AES tidak menyesatkan.
-   [ ] Terdapat tiga pertanyaan quiz interaktif di tengah presentasi.
-   [ ] Setiap jawaban quiz memberikan feedback.
-   [ ] Navigasi slide berfungsi.
-   [ ] Fullscreen dapat digunakan.
-   [ ] Tampilan konsisten dan profesional.
-   [ ] Tidak terdapat tombol palsu, halaman kosong, atau konten dummy.
-   [ ] Website dapat dijalankan tanpa backend.

# 14. Final Instruction for Google AI Studio

Bangun website ini sebagai sebuah produk presentasi edukatif yang
benar-benar siap digunakan di depan dosen dan mahasiswa.

Jangan hanya membuat landing page atau kumpulan card materi. Buat
pengalaman presentasi yang terstruktur, interaktif, visual, dan memiliki
alur pembelajaran yang jelas.

Prioritaskan: 1. Akurasi materi. 2. Keterbacaan saat diproyeksikan. 3.
Pengalaman presentasi yang lancar. 4. Interaksi audiens yang sederhana
dan menyenangkan. 5. Visualisasi AES yang informatif dan benar secara
konsep.

Ikuti seluruh PRD ini. Bangun website secara lengkap, bukan sekadar
mockup. Pastikan seluruh materi, navigasi, quiz, animasi matriks AES,
dan fitur presentasi benar-benar berfungsi. Jangan menghilangkan bagian
materi untuk menyederhanakan proses pengembangan.
