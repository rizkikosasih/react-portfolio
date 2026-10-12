# AGENTS.md - Workspace Rules (portfolio-app)

Panduan teknis dan operasional untuk pengembangan pada repositori portfolio-app (React 19, TypeScript, Vite, Tailwind CSS v4, Sanity CMS).

---

## 1. Kontrak Dual Data Layer (Sanity CMS vs Local Mock)

- Mode development (`npm run dev`) mengonsumsi data lokal via `import.meta.env.DEV = true` dari direktori `src/mocks/*.mock.json`.
- Mode production (`npm run build`) mengonsumsi data langsung dari endpoint Sanity Cloud API melalui custom hook `useSanity`.
- Dilarang menyematkan data tiruan secara langsung di dalam berkas komponen antarmuka. Seluruh data tiruan wajib didefinisikan pada berkas JSON di `src/mocks/` dan dimuat melalui `src/lib/sanity/mock.ts`.
- Setiap penambahan atau modifikasi query GROQ pada `src/lib/sanity/queries.ts` wajib diiringi pembaruan berkas skrip `scripts/generate.sanity.mocks.ts` dan pembaruan struktur berkas mock terkait.

---

## 2. Standar Modularitas Komponen React & Type Safety

- Komponen dibagi secara modular berdasarkan batas domain:
  - `src/components/features/`: Modul domain spesifik per seksi (hero, projects, skillset, experience, education, contact).
  - `src/components/layout/`: Struktur kerangka halaman (Navbar, HomeLayout, SectionWrapper).
  - `src/components/ui/`: Komponen atomik antarmuka dan utilitas visual dasar.
- Batas fungsi render komponen maksimal 20-30 baris eksekusi. Ekstraksi sub-komponen wajib dilakukan jika melebihi batas tersebut.
- Penulisan tipe data wajib ketat:
  - Dilarang menggunakan tipe `any`.
  - Dilarang memaksakan type casting `as unknown as T`.
  - Mengutamakan `interface` dibanding `type` alias untuk pendefinisian props komponen dan bentuk objek.
  - Tipe data respon Sanity wajib merujuk pada skema tergenerasi di `src/types/sanity.types.ts`.

---

## 3. Standar Desain UI/UX Human-Crafted (Anti-Agentic AI Clichés)

### A. Larangan Pola Desain Klise AI Generatif
- Dilarang menggunakan palet warna hiper-saturasi pelangi ungu-sian (*cyberpunk gradient*) yang klise pada latar belakang atau kartu konten.
- Dilarang menambahkan efek partikel melayang, canvas jaring laba-laba, atau efek pendaran neon (*neon glow*) berlebih pada teks dan tombol.
- Dilarang menulis teks mikro (*microcopy*) dengan gaya bahasa robotik atau klise (contoh: *empowering next-gen digital transformation*). Penulisan teks wajib berorientasi pada hasil teknis nyata, lugas, dan profesional.
- Dilarang menempatkan lencana (*badges*) atau ornamen dekoratif tanpa fungsi informatif yang jelas.

### B. Prinsip Desain Terukur
- **Tipografi Terukur**: Mempertahankan skala modular tipografi berbasis geist/inter dengan kontras teks memenuhi standar rasio WCAG AA/AAA.
- **Mikro-Interaksi Halus**: Durasi transisi interaksi berkisar antara 150ms hingga 250ms dengan kurva percepatan alami (`cubic-bezier(0.16, 1, 0.3, 1)` atau `easeOut`).
- **Glassmorphism Fungsional**: Penggunaan efek latar buram (`backdrop-blur`) wajib tipis dengan garis tepi lembut (`border-border/40`) tanpa mengurangi keterbacaan teks utama.
- **Aksesibilitas Sentuh**: Area target klik/sentuh (*touch target*) pada perangkat seluler berukuran minimum 44x44 piksel.

---

## 4. Disiplin Animasi & Performa Web

- Animasi Framer Motion dibatasi hanya pada properti yang mendukung akselerasi GPU (`transform` dan `opacity`).
- Dilarang menganimasikan properti ukuran (`height`, `width`) atau spasi (`margin`, `padding`) yang memicu kalkulasi ulang tata letak (*layout reflow*).
- Setiap komponen animasi berbasis scroll wajib menyertakan properti `viewport={{ once: true }}` guna mencegah eksekusi animasi berulang saat pengguna membaca konten.
- Wajib mematuhi preferensi sistem pengguna melalui media query `prefers-reduced-motion`.
- Penanganan gambar jarak jauh Sanity wajib memanfaatkan helper `urlFor` dengan transformasi format ke WebP serta pembatasan resolusi sesuai kebutuhan kontainer render.

---

## 5. Isolasi Linter & Formatter

- Aturan pemformatan Prettier dilarang dijalankan sebagai aturan ESLint (`eslint-plugin-prettier`). Analisis statis ESLint difokuskan murni untuk validasi kualitas kode, sedangkan Prettier difungsikan mandiri melalui skrip pemformatan.
- Prettier dilarang dieksekusi di tengah-tengah proses penyuntingan berkas. Pemformatan kode dijalankan hanya di akhir proses sebelum penyerahan perubahan.
- Seluruh berkas markdown (`*.md`) wajib dikecualikan di dalam `.prettierignore` untuk menjaga konsistensi format tabel dan blok catatan.

---

## 6. Protokol Privasi PII & Penyamaran Data

- Seluruh pengelolaan data pribadi (nama asli, surel, nomor kontak, foto profil, dan berkas CV) wajib merujuk pada ketentuan teknis di `docs/PRIVACY_MASKING_GUIDE.md`.
- Status penyamaran (*masking* vs *unmasking*) wajib diselaraskan secara konsisten antara berkas komponen, metadata dokumen HTML (`index.html`), dan dokumentasi `PRD.md`.
- Dilarang mempublikasikan berkas lingkungan `.env` atau token otentikasi Sanity ke dalam pelacakan Git.

---

## 7. Kepatuhan Dokumentasi & Siklus Verifikasi

- Setiap perubahan arsitektur komponen, penyesuaian skema, atau pemulihan fitur wajib dicatat pada:
  - `PRD.md` (spesifikasi kebutuhan sistem).
  - `CHANGELOG.md` (riwayat penambahan/perubahan/perbaikan dalam Bahasa Indonesia).
  - `docs/DECISION_LOG.md` (catatan keputusan arsitektur / ADR).
- Sebelum pekerjaan diserahkan kepada pengguna, validasi kode wajib dipastikan lulus melalui perintah verifikasi:

```bash
npm run lint
```

```bash
npm run build
```
