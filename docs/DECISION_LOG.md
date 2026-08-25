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
