# ADR-001: Penonaktifan Tampilan Seksi Kontak pada UI

- **Tanggal**: 2026-08-25
- **Status**: Digantikan oleh adr-004-pemulihan-identitas-publik.md
- **Konteks**: Kebutuhan menjaga privasi dan mencegah akses kontak langsung melalui antarmuka publik tanpa menghapus modul sumber yang sudah dibangun.
- **Alternatif**: Menghapus seluruh komponen kontak dari basis kode secara permanen atau tetap menampilkannya secara terbuka pada halaman utama.
- **Keputusan**: Melepas impor dan pemanggilan komponen `Contact` pada `HomeLayout` serta menghapus tautan navigasi `Contact` pada `Navbar`.
- **Konsekuensi**: Modul komponen kontak tetap tersimpan di codebase lokal untuk keperluan pemulihan di kemudian hari, namun tidak dirender pada peramban klien.
- **Status Implementasi**: Sudah tidak aktif; tampilan seksi kontak dipulihkan kembali melalui `adr-004-pemulihan-identitas-publik.md`.
