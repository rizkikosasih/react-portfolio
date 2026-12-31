# ADR-007: Eliminasi Over-Engineering Navigasi, Tree-Shaking Ikon Statis, dan Penulisan Ulang Teks

- **Tanggal**: 2026-10-29
- **Status**: Diterima
- **Konteks**: Audit codebase mengidentifikasi pembengkakan bundle JavaScript produksi hingga 1.105 kB akibat impor wildcard seluruh pustaka Lucide icons, penggunaan `react-router-dom` v7 pada portofolio halaman tunggal, dependensi Radix UI yang hanya membungkus elemen tautan, serta teks antarmuka yang sarat istilah klise.
- **Alternatif**: Mengaktifkan code-splitting rute tambahan untuk menahan ukuran chunk awal, atau memangkas pustaka perutean, impor ikon wildcard, dan komponen pembungkus yang tidak dibutuhkan.
- **Keputusan**: Mengganti impor ikon dinamis dengan kamus ikon statis *tree-shakeable*, menghapus dependensi `react-router-dom` dan memasang `HomeLayout` langsung di elemen root, mengganti Radix Slot dengan elemen semantik HTML pada `Button` dan `Badge`, menghapus berkas konfigurasi usang (`tailwind.config.js` dan `public/icons.svg`), serta menulis ulang narasi profil, proyek, dan pengalaman dalam Bahasa Indonesia yang lugas.
- **Konsekuensi**: Ukuran bundle JavaScript produksi menyusut signifikan dari 1.105 kB menjadi kurang dari 400 kB, jumlah dependensi berkurang 5 paket, struktur kode lebih ringkas, dan teks antarmuka terbaca lebih alami.
- **Status Implementasi**: Selaras dan aktif pada `src/main.tsx`, `src/components/ui/`, `src/components/features/skillset/`, dan `src/data/*.ts`.
