# Changelog

Semua perubahan pada proyek portfolio-app dicatat dalam berkas ini.

## [2.2.0] - 2026-10-13

### Ditambahkan
- Modul data statis terpusat pada `src/data/` (`hero.data.ts`, `experience.data.ts`, `skills.data.ts`, `projects.data.ts`, `education.data.ts`, `contact.data.ts`).
- Riwayat pekerjaan baru PT Semesta Mahadata Indonesia (Juni 2026 - Sekarang) dengan rincian solusi arsitektur backend dan monolit.
- NestJS dan TypeScript ke dalam daftar keahlian dan riwayat pengalaman.
- Berkas biner lokal gambar proyek, foto profil, dan dokumen resume di direktori `public/`.

### Diubah
- Migrasi seluruh komponen fitur (Hero, Experience, Skillset, Projects, Education, Contact) ke konsumsi data lokal sinkron.
- Pembaruan aturan arsitektur data pada `.agents/AGENTS.md` dan `PRD.md`.
- De-AI-ifikasi seluruh modul konten (`hero`, `experience`, `education`, `projects`, `contact`) ke Bahasa Indonesia teknis natural berbasis fakta dan hasil nyata.
- Pemutakhiran metrik masa kerja profesional menjadi 4+ tahun pengalaman pada bio dan dokumen resume.
- Penyeragaman mikro-teks antarmuka komponen (Navbar, Hero CTA, judul seksi) ke Bahasa Indonesia baku.
- Pembersihan residu konfigurasi Sanity pada `.env`, `.env.local`, dan `.gitignore`.
- Sinkronisasi berkas `docs/RESUME.md` dan penerbitan ulang `public/documents/resume.pdf` 2 halaman A4 dengan tautan portofolio aktif.

### Dihapus
- Ketergantungan paket `@sanity/client` dan `@sanity/image-url`.
- Direktori `studio/`, `src/lib/sanity/`, dan skrip generator mock.
- Direktori data mock `src/mocks/` dan hook asynchronous `useSanity`.
- Komponen skeleton pemuatan data yang tidak lagi digunakan.


## [2.1.0] - 2026-10-12


### Ditambahkan
- Standar operasional workspace komprehensif pada `.agents/AGENTS.md` mencakup kontrak dual data layer, batasan modularitas komponen, dan standar UI/UX human-crafted.
- Panduan skill React 19 untuk SPA Vite pada `.agents/skills/react/SKILL.md`.

### Diubah
- Rekonsiliasi `PRD.md` mengintegrasikan konsep *The Scrolling Story* dan skema riil Sanity CMS.
- Pemulihan seluruh data dan elemen antarmuka yang di-masking pada Hero, Projects, HomeLayout, Navbar, dan `index.html`.
- Pembaruan banner sosial `public/og-image.svg` dengan identitas personal Rizki Kosasih.

### Diperbaiki
- Eliminasi peringatan ESLint `react-refresh/only-export-components` pada komponen Badge dan Button.
- Eliminasi peringatan `@typescript-eslint/no-unused-vars` pada utilitas URL berkas Sanity.

### Dihapus
- Berkas redundan `docs/blueprint-portfolio.md` pasca-konsolidasi ke `PRD.md`.
