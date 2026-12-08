# ADR-002: Penyamaran Data Pribadi dan Penonaktifan Seksi Sensitif

- **Tanggal**: 2026-08-25
- **Status**: Digantikan oleh adr-004-pemulihan-identitas-publik.md
- **Konteks**: Pencegahan kebocoran informasi pribadi (PII) pada tampilan portofolio, metadata HTML, serta data mock lokal saat belum siap dipublikasikan dengan identitas penuh.
- **Alternatif**: Menjadikan repositori dan situs deployment privat sepenuhnya atau melakukan penyamaran terbatas pada antarmuka sambil menonaktifkan seksi yang memuat riwayat personal.
- **Keputusan**: Menonaktifkan tombol unduh CV, foto profil, serta seksi `Education` dan `Experience` dari rendering utama, menetralkan metadata HTML pada `index.html`, dan mensanitasi seluruh berkas mock JSON.
- **Konsekuensi**: Informasi pribadi tidak terekspos pada antarmuka maupun payload data mock lokal selama masa penyamaran berlangsung.
- **Status Implementasi**: Sudah tidak aktif; seluruh identitas dan seksi sensitif telah dipulihkan melalui `adr-004-pemulihan-identitas-publik.md`.
