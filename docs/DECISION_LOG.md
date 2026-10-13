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

