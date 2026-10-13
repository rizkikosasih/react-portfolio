# Portfolio v2

Personal portfolio web application built with React 19, TypeScript, Vite, and Tailwind CSS v4. Menampilkan rekam jejak teknis, karya proyek rekayasa perangkat lunak, dan spesialisasi sistem backend menggunakan arsitektur Content-as-Code statis yang terversi langsung pada Git.

---

## Tech Stack

- Core: React 19, Vite, TypeScript
- Routing: React Router v7
- Styling: Tailwind CSS v4, Radix UI Primitives, Lucide React
- Animation: Framer Motion
- Content Architecture: Content-as-Code (`src/data/*.ts`)
- Theming: next-themes

---

## Struktur Folder

```text
portfolio-app/
├── public/              # Aset statis lokal (gambar proyek, profil, dokumen resume)
├── src/
│   ├── assets/          # Ikon SVG dan vektor
│   ├── components/
│   │   ├── features/    # Modul per seksi (hero, projects, skillset, experience, education, contact)
│   │   ├── layout/      # Komponen kerangka (Navbar, HomeLayout, SectionWrapper)
│   │   └── ui/          # Komponen atomik antarmuka
│   ├── data/            # Modul data statis terpusat (Content-as-Code)
│   ├── styles/          # Pengaturan CSS dan Tailwind v4
│   └── main.tsx         # Titik masuk aplikasi
├── docs/                # Dokumentasi arsitektur dan resume Markdown
├── .agents/             # Konfigurasi agen dan aturan workspace
└── index.html           # Template dokumen HTML utama
```

---

## Fitur Utama & Kualitas Teknis

- Content-as-Code Architecture: Seluruh data konten dikelola terpusat di `src/data/` dengan pengetatan antarmuka TypeScript tanpa toleransi tipe any.
- Performance & Zero Runtime Fetch: Menghilangkan latensi transmisi jaringan runtime CMS pihak ketiga; data dimuat secara sinkron.
- Horizontal Gallery Drag-to-Scroll: Katalog proyek dengan transisi geser horizontal, responsif kursor seret, dan penanganan klik aman.
- Single Open Accordion: Riwayat pengalaman profesional eksklusif satu item terbuka untuk menjaga kenyamanan pembacaan.
- Akselerasi GPU: Animasi Framer Motion dibatasi pada properti transform dan opacity dengan `viewport={{ once: true }}` dan kepatuhan terhadap `prefers-reduced-motion`.

---

## Alur Kerja Pengembangan

1. Pemasangan dependensi:

```bash
npm install
```

2. Menjalankan server development:

```bash
npm run dev
```

3. Analisis statis linter:

```bash
npm run lint
```

4. Kompilasi build produksi:

```bash
npm run build
```

