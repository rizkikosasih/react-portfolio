# ADR-005: Migrasi Menuju Arsitektur Content-as-Code dan Penghapusan Sanity CMS

- **Tanggal**: 2026-10-13
- **Status**: Diterima
- **Konteks**: Kompleksitas pemeliharaan Sanity CMS (skema studio terpisah, dual layer mock vs live API, dependensi pihak ketiga, serta latensi pengambilan data) tidak sebanding dengan frekuensi pembaruan konten portofolio personal.
- **Alternatif**: Tetap menggunakan Sanity CMS dengan lapisan caching klien tambahan, atau memindahkan seluruh dataset konten menjadi modul TypeScript statis di dalam repositori.
- **Keputusan**: Menghapus total integrasi Sanity CMS (`@sanity/client`, `@sanity/image-url`, direktori `studio/`, `src/mocks/`, serta hook `useSanity`), memigrasikan seluruh struktur data ke modul statis terpusat bertipe TypeScript (`src/data/*.ts`), dan memindahkan aset media biner ke direktori `public/`.
- **Konsekuensi**: Kode antarmuka menjadi sepenuhnya sinkron tanpa ketergantungan runtime API pihak ketiga, mempercepat waktu build dan muat halaman, serta menyederhanakan pemeliharaan konten langsung melalui Git.
- **Status Implementasi**: Selaras dan aktif penuh pada `src/data/` serta seluruh komponen fitur di `src/components/features/`.
