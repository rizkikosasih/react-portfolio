# Rizki Kosasih - Portofolio Pribadi

Aplikasi web portofolio pribadi untuk menampilkan proyek rekayasa backend, rekam jejak arsitektur sistem, dan pengalaman pengembangan perangkat lunak. Aplikasi ini ditulis dengan TypeScript mode ketat, ukuran bundel ringkas, serta rendering sisi klien yang cepat.

Demo Langsung: [https://portfolio-rizki-kosasih.vercel.app](https://portfolio-rizki-kosasih.vercel.app)

---

## Tumpukan Teknologi

- **Runtime Inti**: React 19, Vite, TypeScript
- **Styling**: Tailwind CSS v4, Lucide React
- **Animasi**: Framer Motion
- **Pengelolaan Tema**: next-themes
- **Arsitektur Data**: Content-as-Code (`src/data/*.ts`)

---

## Sorotan Teknis

- **Arsitektur Content-as-Code**: Seluruh data profil, proyek, riwayat pekerjaan, pendidikan, keahlian, dan kontak dikelola sebagai modul TypeScript statis di `src/data/`, sehingga aplikasi berjalan tanpa latensi maupun ketergantungan API CMS eksternal saat runtime.
- **Pengiriman Aset dengan Tree-Shaking**: Pemetaan kamus ikon statis memastikan hanya ikon yang dirujuk aktif yang masuk ke hasil kompilasi produksi (`397.90 kB JS, 126.08 kB gzip`).
- **Mikro-Interaksi Berakselerasi GPU**: Transisi komponen membatasi animasi pada properti komposit GPU (`transform`, `opacity`) dan ekspansi baris CSS Grid agar tidak memicu kalkulasi ulang tata letak peramban.
- **Navigasi Satu Halaman**: Perpindahan antar seksi berjalan melalui tautan anchor dalam halaman tanpa beban pustaka perutean klien tambahan.
- **Pengetikan TypeScript Ketat**: Kontrak data dan properti komponen didefinisikan melalui antarmuka eksplisit tanpa tipe `any`.

---

## Struktur Proyek

```text
react-portfolio/
├── public/
│   ├── documents/
│   │   └── resume.pdf
│   └── images/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── features/
│   │   │   ├── contact/
│   │   │   ├── education/
│   │   │   ├── experience/
│   │   │   ├── hero/
│   │   │   ├── projects/
│   │   │   └── skillset/
│   │   ├── layout/
│   │   └── ui/
│   ├── data/
│   ├── styles/
│   │   └── index.css
│   ├── utils/
│   └── main.tsx
└── package.json
```

---

## Menjalankan Secara Lokal

1. Pasang seluruh dependensi proyek:

```bash
npm install
```

2. Jalankan server pengembangan lokal:

```bash
npm run dev
```

3. Jalankan analisis statis kode:

```bash
npm run lint
```

4. Bangun bundel produksi:

```bash
npm run build
```

5. Pratinjau hasil build produksi secara lokal:

```bash
npm run preview
```
