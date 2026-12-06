# AGENTS.md - Workspace Rules (portfolio-app)

Panduan teknis dan operasional untuk pengembangan pada repositori portfolio-app (React 19, TypeScript, Vite, Tailwind CSS v4, Content-as-Code).

---

## 1. Kontrak Arsitektur Data (Content-as-Code)

- Seluruh data konten dikelola secara terpusat melalui modul TypeScript statis di direktori `src/data/` (`hero.data.ts`, `projects.data.ts`, `skills.data.ts`, `experience.data.ts`, `education.data.ts`, `contact.data.ts`).
- Komponen mengonsumsi data secara langsung dan sinkron tanpa pemanggilan asynchronous atau layer mock terpisah.
- Komponen fitur dilarang meng-hardcode nama, peran, bio, atau riwayat kerja apabila propertinya sudah tersedia pada `src/data/`.
- Aset biner statis (gambar proyek, foto profil, dokumen resume) disimpan secara lokal pada direktori `public/` (`public/images/`, `public/documents/`).

---

## 2. Standar Modularitas Komponen React & Type Safety

- Komponen dibagi secara modular berdasarkan batas domain:
  - `src/components/features/`: Modul domain spesifik per seksi (hero, projects, skillset, experience, education, contact).
  - `src/components/layout/`: Struktur kerangka halaman (`Navbar`, `HomeLayout`, `SectionHeader`, `SectionWrapper`).
  - `src/components/ui/`: Komponen atomik antarmuka dan utilitas visual dasar.
- Batas fungsi render komponen maksimal 20-30 baris eksekusi. Ekstraksi sub-komponen wajib dilakukan jika melebihi batas tersebut.
- Impor ikon Lucide wajib melalui pemetaan kamus ikon statis (*tree-shakeable*). Dilarang melakukan impor wildcard (`import * as Icons from 'lucide-react'`).
- Penulisan tipe data wajib ketat:
  - Dilarang menggunakan tipe `any`.
  - Dilarang memaksakan type casting `as unknown as T`.
  - Mengutamakan `interface` dibanding `type` alias untuk pendefinisian props komponen dan bentuk objek.
  - Tipe data konten didefinisikan secara eksplisit di modul data `src/data/` dan diekspor ke komponen terkait.

---

## 3. Standar Desain UI/UX Human-Crafted (Anti-Agentic AI Clichés)

### A. Larangan Pola Desain Klise AI Generatif
- Dilarang menggunakan palet warna hiper-saturasi pelangi ungu-sian (*cyberpunk gradient*) yang klise pada latar belakang atau kartu konten.
- Dilarang menambahkan efek partikel melayang, canvas jaring laba-laba, atau efek pendaran neon (*neon glow*) berlebih pada teks dan tombol.
- Dilarang menulis teks mikro (*microcopy*) dengan gaya bahasa robotik atau klise (contoh: *empowering next-gen digital transformation*). Penulisan teks wajib berorientasi pada hasil teknis nyata, lugas, dan profesional.
- Dilarang menempatkan lencana (*badges*) atau ornamen dekoratif tanpa fungsi informatif yang jelas.

### B. Prinsip Desain Terukur
- **Tipografi & Kontras Terukur**: Mempertahankan skala modular tipografi berbasis `@fontsource-variable/geist` dengan token warna OKLCH berstandar kontras tinggi WCAG AAA (*outdoor sunlight legibility*).
- **Mikro-Interaksi Halus**: Durasi transisi interaksi berkisar antara 150ms hingga 250ms dengan kurva percepatan alami (`cubic-bezier(0.16, 1, 0.3, 1)` atau `easeOut`).
- **Glassmorphism Fungsional**: Penggunaan efek latar buram (`backdrop-blur`) wajib tipis dengan garis tepi lembut (`border-border/40`) tanpa mengurangi keterbacaan teks utama.
- **Aksesibilitas Sentuh**: Area target klik/sentuh (*touch target*) pada perangkat seluler berukuran minimum 44x44 piksel.

---

## 4. Disiplin Animasi & Performa Web

- Animasi Framer Motion dibatasi hanya pada properti yang mendukung akselerasi GPU (`transform` dan `opacity`).
- Dilarang menganimasikan properti ukuran (`height`, `width`) atau spasi (`margin`, `padding`) yang memicu kalkulasi ulang tata letak (*layout reflow*).
- Gunakan transisi CSS Grid (`grid-template-rows`) untuk ekspansi accordion bebas reflow dan properti transform `scaleX` berbasis GPU untuk indikator progres.
- Setiap komponen animasi berbasis scroll wajib menyertakan properti `viewport={{ once: true }}` guna mencegah eksekusi animasi berulang saat pengguna membaca konten.
- Wajib mematuhi preferensi sistem pengguna melalui media query `prefers-reduced-motion`.
- Penanganan aset gambar statis wajib menjaga efisiensi path lokal serta pembatasan rasio aspek kontainer render.

---

## 5. Isolasi Linter & Formatter

- Aturan pemformatan Prettier dilarang dijalankan sebagai aturan ESLint (`eslint-plugin-prettier`). Analisis statis ESLint difokuskan murni untuk validasi kualitas kode, sedangkan Prettier difungsikan mandiri melalui skrip pemformatan.
- Prettier dilarang dieksekusi di tengah-tengah proses penyuntingan berkas. Pemformatan kode dijalankan hanya di akhir proses sebelum penyerahan perubahan.
- Seluruh berkas markdown (`*.md`) wajib dikecualikan di dalam `.prettierignore` untuk menjaga konsistensi format tabel dan blok catatan.

---

## 6. Protokol Privasi PII & Kebersihan Dependensi

- Seluruh pengelolaan data pribadi (nama asli, surel, nomor kontak, foto profil, dan berkas CV) wajib merujuk pada ketentuan teknis di `docs/PRIVACY_MASKING_GUIDE.md`.
- Status penyamaran (*masking* vs *unmasking*) wajib diselaraskan secara konsisten antara berkas komponen, metadata dokumen HTML (`index.html`), dan dokumentasi `PRD.md`.
- Dilarang mempublikasikan berkas lingkungan `.env` maupun kredensial dan token sensitif ke dalam pelacakan Git.
- Dilarang memasang paket CLI generator atau tooling pengembang (seperti `shadcn`) pada `dependencies` produksi apabila tidak dikonsumsi saat runtime maupun kompilasi aset.

---

## 7. Kepatuhan Dokumentasi & Siklus Verifikasi

- Setiap perubahan arsitektur komponen, penyesuaian skema, atau pemulihan fitur wajib dicatat pada:
  - `PRD.md` (spesifikasi kebutuhan sistem).
  - `CHANGELOG.md` (riwayat penambahan, penyesuaian, dan perbaikan dalam Bahasa Indonesia).
  - `docs/DECISION_LOG.md` (catatan keputusan arsitektur tingkat makro, bukan ADR mikro harian).
- Sebelum pekerjaan diserahkan kepada pengguna, validasi kode wajib dipastikan lulus melalui perintah verifikasi:

```bash
npm run lint
```

```bash
npx tsc --noEmit
```

```bash
npm run build
```

```bash
npm audit
```
