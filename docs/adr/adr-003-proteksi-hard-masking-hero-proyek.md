# ADR-003: Proteksi Hard-Masking Komponen Hero dan Proyek

- **Tanggal**: 2026-08-25
- **Status**: Digantikan oleh adr-004-pemulihan-identitas-publik.md
- **Konteks**: Respons Sanity CMS live pada lingkungan produksi masih mengembalikan payload identitas asli sebelum dataset remote diubah.
- **Alternatif**: Mengandalkan perubahan dataset pada Sanity Studio secara langsung atau melakukan penyaringan data di level komponen antarmuka.
- **Keputusan**: Melakukan sanitasi dan penimpaan nilai data langsung di level kode komponen Hero dan Projects, serta menghapus gambar thumbnail yang memuat teks nama asli.
- **Konsekuensi**: Antarmuka tetap terproteksi secara independen di sisi klien tanpa ketergantungan pada jadwal perubahan dataset di Sanity Studio.
- **Status Implementasi**: Sudah tidak aktif; hard-masking telah dilepas pada `adr-004-pemulihan-identitas-publik.md` dan arsitektur Sanity CMS dihapus pada `adr-005-migrasi-content-as-code.md`.
