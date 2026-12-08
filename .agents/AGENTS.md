# AGENTS.md - Workspace Rules (react-portfolio)

Aturan spesifik repositori `react-portfolio` (React 19, TypeScript, Vite, Tailwind CSS v4, Content-as-Code). Seluruh standar umum rekayasa, alur Git, isolasi linter/formatter, keamanan, dan aktivasi skill (`react-guidelines`, `typescript-guidelines`, `impeccable`, `humanizer`, `architecture-decision-records`, `workspace-documentation`) diwarisi dari `AGENTS-GLOBAL.md`.

## 1. Kontrak Data Content-as-Code & Aset Statis

- Seluruh dataset konten dikelola terpusat secara sinkron melalui modul TypeScript di `src/data/` (`hero.data.ts`, `projects.data.ts`, `skills.data.ts`, `experience.data.ts`, `education.data.ts`, `contact.data.ts`) tanpa layer mock atau fetch asinkron.
- Komponen fitur dilarang meng-hardcode nama, peran, bio, proyek, atau riwayat kerja apabila properti datanya sudah tersedia di `src/data/`.
- Aset biner statis (foto profil, gambar proyek, dokumen resume PDF) disimpan lokal di `public/images/` dan `public/documents/`.

## 2. Batas Direktori Komponen

- `src/components/features/`: Modul domain per seksi (`hero`, `projects`, `skillset`, `experience`, `education`, `contact`).
- `src/components/layout/`: Struktur kerangka halaman (`Navbar`, `HomeLayout`, `SectionHeader`, `SectionWrapper`).
- `src/components/ui/`: Komponen atomik HTML semantik dan utilitas visual dasar.

## 3. Konvensi Visual & Interaksi Proyek

- Tipografi menggunakan `@fontsource-variable/geist` dan token warna OKLCH kontras tinggi pada `src/styles/index.css` sesuai rujukan `docs/registry/COMPONENT_TOKENS.md`.
- Ekspansi accordion pengalaman kerja menggunakan transisi CSS Grid (`grid-template-rows`), sedangkan indikator progres galeri proyek menggunakan `scaleX` berbasis GPU dengan `viewport={{ once: true }}` serta kepatuhan terhadap `prefers-reduced-motion`.

## 4. Dokumentasi, Publikasi & Verifikasi

- Berkas dokumentasi aktif proyek terdiri atas `PRD.md`, `DEV_LOG.md`, catatan keputusan arsitektur di `docs/adr/adr-xxx-<slug>.md`, dan `docs/KNOWN_ISSUES.md`.
- Publikasi produksi berjalan otomatis ke Vercel dari branch `main` dengan konfigurasi rewrite SPA pada `vercel.json`.
- Validasi lokal wajib lulus sebelum penyerahan perubahan:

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
