# Decision Log

## ADR-001: Penonaktifan Tampilan Seksi Kontak pada UI
- **Status**: Diterima
- **Konteks**: Kebutuhan privasi dan pencegahan kontak tanpa menghapus modul sumber.
- **Keputusan**: Melepas import dan pemanggilan komponen Contact pada HomeLayout serta menghapus tautan Contact pada Navbar.
- **Konsekuensi**: Modul Contact tetap berada di codebase lokal tetapi tidak dirender pada browser client.

## ADR-002: Penyamaran Data Pribadi dan Penonaktifan Seksi Sensitif
- **Status**: Diterima
- **Konteks**: Pencegahan kebocoran informasi pribadi (PII) pada portofolio.
- **Keputusan**: Menonaktifkan tombol unduh CV, foto profil, dan seksi Education serta Experience dari rendering utama, menetralkan metadata HTML, dan mensanitasi seluruh berkas mock JSON.
- **Konsekuensi**: Informasi pribadi tidak lagi terekspos pada tampilan antarmuka dan data mock lokal.

## ADR-003: Proteksi Hard-Masking Komponen Hero dan Proyek
- **Status**: Diterima
- **Konteks**: Respon Sanity CMS live pada mode produksi masih mengembalikan payload asli sebelum dataset remote diubah.
- **Keputusan**: Melakukan sanitasi dan penimpaan nilai data langsung di level kode komponen Hero dan Projects, serta menghapus gambar thumbnail yang memuat teks nama asli.
- **Konsekuensi**: Antarmuka terproteksi secara independen tanpa ketergantungan pada perubahan dataset di Sanity Studio.

## ADR-004: Pemulihan Identitas Publik (Unmasking) dan Rekonsiliasi Dokumen Spesifikasi
- **Status**: Diterima
- **Konteks**: Kesiapan portofolio untuk dipublikasikan secara penuh dengan identitas profesional asli.
- **Keputusan**: Memulihkan query Sanity, tombol unduh CV, dan foto profil pada Hero; mengembalikan konsumsi data asli pada Projects; mengaktifkan kembali seksi Experience, Education, dan Contact pada HomeLayout; memulihkan navigasi Navbar dan metadata SEO; memperbarui banner og-image; serta mengonsolidasikan blueprint ke dalam PRD.md.
- **Konsekuensi**: Seluruh identitas profesional Rizki Kosasih kembali tampil utuh di lingkungan development maupun produksi.

## ADR-005: Migrasi Menuju Arsitektur Content-as-Code dan Penghapusan Sanity CMS
- **Status**: Diterima
- **Konteks**: Kompleksitas overhead Sanity CMS (skema studio terpisah, dual layer mock vs live API, dependensi pihak ketiga, latensi fetch) tidak sebanding dengan kebutuhan pembaruan portofolio personal.
- **Keputusan**: Menghapus total integrasi Sanity CMS dan memigrasikan seluruh struktur data ke modul statis terpusat bertipe data TypeScript (`src/data/*.ts`) serta memindahkan aset media biner ke direktori `public/`.
- **Konsekuensi**: Kode antarmuka menjadi sepenuhnya sinkron, menghilangkan kebergantungan runtime API pihak ketiga, mempercepat build dan render time, serta menyederhanakan pemeliharaan konten langsung via Git.

## ADR-006: Modernisasi Visual UI/UX, Eliminasi Klise AI, dan Akselerasi GPU
- **Status**: Diterima
- **Konteks**: Antarmuka sebelumnya memuat ornamen klise AI generatif (pendaran neon, palet warna pelangi jenuh, blob blur bertumpuk), pelanggaran reflow tata letak dokumen pada accordion dan progress bar, serta rasio kontras teks yang rentan pudar saat terkena pantulan sinar matahari di luar ruangan.
- **Keputusan**: Mengeliminasi token `--primary-glow`, menyesuaikan token OKLCH ke rasio kontras WCAG AAA (*outdoor sunlight legibility*), merestrukturisasi Bento Grid ke empat klaster domain fungsional simetris, mengganti animasi dimensi Framer Motion menjadi ekspansi CSS Grid dan GPU `scaleX` bebas reflow, menyajikan frame foto presisi dan thumbnail 16:10 bersih, serta melengkapi affordance navigasi drag-to-scroll dan tombol salin surel.
- **Konsekuensi**: Estetika visual beralih menjadi profesional terstruktur (*human-crafted*), keterbacaan tetap terjaga di bawah sinar matahari langsung, frame rate interaksi stabil pada thread komposit GPU, dan tata letak seimbang di seluruh resolusi layar.

## ADR-007: Eliminasi Over-Engineering Navigasi, Tree-Shaking Ikon Statis, dan Humanisasi Teks
- **Status**: Diterima
- **Konteks**: Audit Ponytail mengidentifikasi pembengkakan bundle produksi hingga 1.105 kB akibat impor wildcard seluruh pustaka Lucide icons, pemakaian React Router v7 pada portofolio halaman tunggal, dependensi Radix UI yang hanya membungkus elemen link, serta copywriting antarmuka yang sarat jargon korporat buatan AI.
- **Keputusan**: Mengganti impor ikon dinamis dengan kamus ikon statis tree-shakeable, menghapus dependensi `react-router-dom` dan me-mount layout langsung di elemen root, mengganti Radix Slot dengan elemen semantik HTML pada Button dan Badge, menghapus berkas konfigurasi usang (`tailwind.config.js` dan `public/icons.svg`), serta menulis ulang seluruh narasi profil, proyek, dan pengalaman menggunakan prinsip Humanizer Bahasa Indonesia.
- **Konsekuensi**: Ukuran bundle JavaScript produksi menyusut drastis dari 1.105 kB ke <200 kB, dependensi berkurang sebanyak 5 paket, struktur kode menjadi ringkas dan mudah dipelihara, serta gaya bahasa antarmuka terdengar alami dan profesional.

