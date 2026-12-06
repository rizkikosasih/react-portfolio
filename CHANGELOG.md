# Changelog

Semua perubahan pada proyek portfolio-app dicatat dalam berkas ini.

## [2.5.0] - 2026-12-06

### Diubah
- Penyeragaman peran profil utama dan jabatan aktif PT Semesta Mahadata Indonesia menjadi `Backend Developer` pada `src/data/hero.data.ts` dan `src/data/experience.data.ts`.
- Penghapusan teks peran hardcode pada `HeroContent` dan `HeroStatusCard` agar seluruh komponen Hero mengonsumsi sumber data terpusat dari `src/data/` melalui kontrak `HeroContentProps` yang diperluas.
- Penyelarasan metadata SEO/Open Graph pada `index.html` dan teks subtitle pada `public/og-image.svg` menjadi `Backend Developer`.
- Sinkronisasi ringkasan profil pada `docs/RESUME.md`, penerbitan ulang `public/documents/resume.pdf`, penyelarasan panduan `docs/linkedin-showcase.md`, dan pembaruan spesifikasi Hero pada `PRD.md`.
- Pemutakhiran panduan workspace `.agents/AGENTS.md` dan `.agents/skills/react/SKILL.md` terhadap arsitektur Content-as-Code, kamus ikon statis tree-shakeable, dan kebersihan dependensi.

### Diperbaiki
- Penyelesaian seluruh 32 kerentanan dependensi hasil `npm audit` pada `package-lock.json` melalui resolusi versi non-breaking pada toolchain build dan linter (`vite`, `eslint`, `typescript-eslint`, `postcss`, `minimatch`, `cross-spawn`, serta dependensi transitif terkait).

### Dihapus
- Pelepasan paket CLI `shadcn` dari `dependencies` pada `package.json` beserta impor stylesheet tidak terpakai `@import 'shadcn/tailwind.css';` pada `src/styles/index.css`.

## [2.4.0] - 2026-10-29

### Diubah
- Pemetaan ikon keahlian teknis menjadi kamus ikon statis tree-shakeable menggantikan impor dinamis wildcard.
- Komponen Button dan Badge menggunakan elemen HTML semantik murni menggantikan Radix UI Slot.
- Pemasangan HomeLayout langsung pada elemen root DOM tanpa router.
- Seluruh teks profil, ringkasan pengalaman kerja, deskripsi proyek, dan ajakan kontak diselaraskan menggunakan prinsip Humanizer Bahasa Indonesia.
- Indikator status ketersediaan kerja pada Navbar menjadi "Terbuka untuk Peluang Kerja".

### Dihapus
- Pustaka perutean `react-router-dom` beserta komponen `src/components/NotFound.tsx`.
- Dependensi `radix-ui`, `dotenv`, dan `eslint-plugin-prettier` dari konfigurasi proyek.
- Berkas konfigurasi Tailwind v3 `tailwind.config.js` dan sprite template `public/icons.svg`.
- Berkas utilitas dinamis `src/utils/icon.ts`, `src/utils/string.ts`, dan wrapper `src/components/theme-provider.tsx`.
- Berkas placeholder `src/components/features/projects/ProjectImagePlaceholder.tsx`.

## [2.3.0] - 2026-10-13

### Ditambahkan
- Status indikator ketersediaan kerja pada navigasi Navbar dan bingkai foto profil Hero.
- Badge metadata spesialisasi teknis ("Backend & Full-Stack Engineer" dan "4+ Tahun Pengalaman Enterprise") pada Hero.
- Jalur statistik kuantitatif (HeroMetrics) berisi rekam jejak faktual pengalaman kerja, institusi profesional, dan spesialisasi teknis pada kolom kiri Hero.
- Kartu status posisi aktif dan klaster stack produksi (HeroStatusCard) pada kolom kanan Hero.
- Lapisan tekstur kisi ambien cetak biru (blueprint grid) dengan masking radial pada latar seksi Hero.
- Affordance visual penunjuk gestur ("Geser untuk Menjelajah") dan tombol panah navigasi sekunder pada galeri proyek horizontal.
- Ikon penunjuk ekspansi chevron dengan rotasi 200ms pada header accordion pengalaman kerja.
- Tombol aksi penyalinan alamat surel langsung pada panel kontak.
- Konfigurasi empat klaster domain fungsional keahlian teknis pada modul pembantu keahlian.

### Diubah
- Nilai token warna OKLCH pada `src/styles/index.css` menuju standar rasio kontras WCAG AAA, peredaman silau kanvas mode terang (`oklch(0.96 0 0)`), dan keterbacaan di bawah sinar matahari langsung.
- Spesifikasi token tipografi modular Geist dan batas radius pada `docs/registry/COMPONENT_TOKENS.md`.
- Desain bingkai foto profil Hero menjadi lingkaran presisi dengan garis batas netral.
- Rasio thumbnail kartu proyek menjadi 16:10 bersih dengan tombol aksi terintegrasi di area bawah kartu.
- Progress bar indikator galeri proyek menjadi animasi scaleX berbasis akselerasi GPU tanpa kalkulasi ulang tata letak.
- Tata letak kisi keahlian (SkillGrid) menjadi empat kelompok domain fungsional simetris dengan ikon monokromatik netral.
- Mekanisme ekspansi accordion riwayat pekerjaan (ExperienceBody) menjadi transisi baris CSS Grid bebas kalkulasi ulang tata letak.
- Format kartu riwayat pendidikan (EducationCard) menjadi kartu kredensial dua kolom formal.
- Standar padding vertikal pembungkus seksi (SectionWrapper) dari py-24 menjadi py-12 md:py-16 untuk menyeimbangkan ritme jarak antar-seksi.
- Durasi transisi interaksi mikro di seluruh komponen antarmuka menjadi rentang 150ms-250ms.
- Rujukan gambar metadata Open Graph dan thumbnail galeri proyek Portofolio Website beralih menggunakan berkas vektor `public/og-image.svg`.
- Penulisan teks deskripsi ajakan komunikasi pada panel kontak menjadi gaya bahasa alami dan profesional.
- Dokumen rujukan `docs/linkedin-showcase.md` sesuai arsitektur Content-as-Code dan profil 4+ tahun pengalaman kerja enterprise.

### Dihapus
- Variabel `--primary-glow` dan pendaran aura neon pada seluruh kartu antarmuka.
- Berkas template yang tidak digunakan `src/App.css` dan `src/components/features/hero/HeroProfileBlob.tsx`.
- Berkas komponen `src/components/ui/skeleton.tsx` yang tidak lagi digunakan pasca-migrasi Content-as-Code.
- Aset biner dan ikon usang `src/assets/blob-profile.svg`, `src/assets/hero.png`, `src/assets/icons/react.svg`, `src/assets/icons/vite.svg`, dan `src/assets/icons/z404z.svg`.
- Berkas gambar penyamaran usang `public/og-image.png` dan `public/images/projects/portfolio.png`.
- Direktori kosong `src/pages`.
- Duplikasi gambar latar belakang kabur pada thumbnail proyek.
- Ornamen bola pendaran dan garis gradien melebar pada kartu riwayat pendidikan.
- Kelas stylesheet warna yang tidak terdaftar pada komponen kontak.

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
