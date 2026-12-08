# ADR-004: Pemulihan Identitas Publik (Unmasking) dan Rekonsiliasi Dokumen Spesifikasi

- **Tanggal**: 2026-10-12
- **Status**: Diterima
- **Konteks**: Portofolio siap dipublikasikan secara penuh dengan identitas profesional asli setelah periode penyamaran data selesai.
- **Alternatif**: Mempertahankan mode penyamaran parsial atau memulihkan hanya sebagian seksi profil tanpa menyelaraskan metadata SEO dan dokumentasi spesifikasi.
- **Keputusan**: Memulihkan tombol unduh CV, foto profil pada Hero, serta konsumsi data asli pada Projects; mengaktifkan kembali seksi `Experience`, `Education`, dan `Contact` pada `HomeLayout`; memulihkan navigasi `Navbar`, metadata SEO pada `index.html`, dan banner `og-image`; serta mengonsolidasikan blueprint ke dalam `PRD.md`.
- **Konsekuensi**: Seluruh identitas profesional Rizki Kosasih beserta riwayat kerja, pendidikan, dan kanal kontak tampil utuh di lingkungan pengembangan maupun produksi.
- **Status Implementasi**: Selaras dan aktif pada basis kode; lapisan pengambilan data Sanity yang sempat dipulihkan pada keputusan ini selanjutnya dimigrasikan ke modul statis melalui `adr-005-migrasi-content-as-code.md`.
