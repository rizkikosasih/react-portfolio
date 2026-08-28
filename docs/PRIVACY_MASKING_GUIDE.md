# Panduan Penandaan Penyamaran Data (Masking) dan Pemulihan Publikasi

Dokumen ini memuat catatan arsitektur pengambilan data, daftar penandaan seluruh elemen yang disamarkan (di-masking), serta prosedur teknis pembukaan kembali (unmasking) saat portofolio siap dipublikasikan penuh.

---

## 1. Arsitektur Pengambilan Data

Aplikasi ini menggunakan 2 mode pengambilan data yang terpisah secara lingkungan:

| Lingkungan | Mekanisme Data | Keterangan Teknis |
| :--- | :--- | :--- |
| **Development (`npm run dev`)** | **Local Mock (`src/mocks/`)** | Variabel `USE_MOCK = import.meta.env.DEV` bernilai `true`. Data dibaca dari berkas JSON lokal. Skrip `npm run generate:mock` digunakan untuk sinkronisasi dataset Sanity ke berkas mock. |
| **Production (`npm run build` / Live)** | **Sanity Cloud API (1x Fetch + Cache)** | `USE_MOCK` bernilai `false`. Data diambil via `@sanity/client` langsung ke cloud Sanity CMS sebanyak 1 kali per *query key*, kemudian disimpan pada *in-memory cache* (`Map`) peramban selama sesi aktif. Kunci cache dapat di-invalidasi kapan saja melalui variabel `VITE_CACHE_VERSION`. |

---

## 2. Inventaris Penandaan Elemen yang Di-Masking

### A. Seksi Hero (`src/components/features/hero/Hero.tsx`)
- **Status Masking**:
  - Pemanggilan hook `useSanity(heroQuery)` dilepas total. Peramban **tidak mengirimkan request data hero** ke Sanity API, sehingga payload nama asli dan bio personal tidak ditransmisikan melalui jaringan.
  - Nama diatur statis: `"Software Engineer"`.
  - Bio diatur statis: `"Software Engineer dengan fokus pada perancangan sistem web modern, arsitektur backend, dan manajemen database berskala tinggi."`.
  - Parameter `resumeUrl` (unduh CV) ditiadakan.
  - Komponen `HeroImage` (foto profil) dilepas dari JSX.

### B. Seksi Proyek (`src/components/features/projects/Projects.tsx`)
- **Status Masking**:
  - Kartu **Portofolio Website**: Tautan `github` dan `demo` diatur menjadi `undefined` (tombol aksi ditiadakan). Properti `image` diarahkan langsung ke visual banner anonim `/og-image.png` (tidak menggunakan placeholder kosong).
  - Kartu **Lainnya (Task Management, CineGallery, CRM Web Whatsapp)**: Tetap mengonsumsi data asli langsung dari respon Sanity API (`p.github`, `p.demo`, `p.image`).

### C. Seksi Layout Utama (`src/components/layout/HomeLayout.tsx`)
- **Status Masking**:
  - Pemanggilan komponen `<Contact />`, `<Education />`, dan `<Experience />` dilepas dari pohon render tag `<main>`.
  - Karena komponen tidak di-mount, peramban **tidak mengeksekusi query jaringan** `contactQuery`, `educationQuery`, maupun `experienceQuery` ke Sanity.

### D. Header & Navigasi (`src/components/layout/Navbar.tsx`)
- **Status Masking**:
  - Teks brand diubah dari nama personal menjadi `Portfolio`.
  - Array `navLinks` dibatasi hanya untuk menu `About`, `Projects`, dan `Skills`. Menu `Contact`, `Education`, dan `Experience` dilepas.

### E. Metadata Statis & Banner Pratinjau Sosial (`index.html` & `public/og-image.png`)
- **Status Masking**:
  - Tag `<title>` dan `<meta property="og:title">` bernilai `Software Engineer | Portfolio`.
  - Berkas `public/og-image.png` (resolusi 1200x630) dibuat dengan tema visual gelap *obsidian*, kartu *glassmorphism*, teks `Software Engineer`, dan badge teknologi tanpa identitas personal.
  - Tag `<meta property="og:image" content="/og-image.png" />` dan tag Twitter Card ditautkan ke banner anonim tersebut.

---

## 3. Prosedur Pembukaan Kembali (Unmasking / Restore)

Saat kondisi siap untuk mempublikasikan kembali seluruh identitas asli, lakukan langkah pemulihan berikut:

### Langkah 1: Mengembalikan Query & Visual pada Seksi Hero
Buka `src/components/features/hero/Hero.tsx`, pasang kembali `useSanity`, `heroQuery`, `resumeUrl`, dan `HeroImage`:
```tsx
import { useSanity } from '@/hooks/useSanity'
import { heroQuery, getFileUrl, urlFor } from '@/lib/sanity'

import type { HeroData } from './hero.types'
import HeroContent from './HeroContent'
import HeroImage from './HeroImage'
import HeroSkeleton from './HeroSkeleton'

const Hero = () => {
  const { data, loading } = useSanity<HeroData>(heroQuery)

  if (loading) return <HeroSkeleton />
  if (!data) return null

  return (
    <div className="relative flex min-h-[90vh] w-full items-center justify-center overflow-hidden px-4 sm:px-8">
      <div className="bg-primary/10 absolute top-1/4 left-1/4 -z-10 h-72 w-72 rounded-full blur-[100px]" />
      <div className="absolute right-1/4 bottom-1/4 -z-10 h-96 w-96 rounded-full bg-blue-600/20 blur-[120px]" />

      <div className="container mx-auto">
        <div className="flex flex-col-reverse items-center justify-between gap-12 lg:flex-row lg:items-center">
          <div className="w-full lg:w-1/2">
            <HeroContent
              name={data.name || 'Developer'}
              bio={data.bio || 'Membangun sistem skalabel.'}
              resumeUrl={
                data.resume?.asset?._ref
                  ? getFileUrl(data.resume.asset._ref)
                  : undefined
              }
            />
          </div>

          <div className="flex w-full justify-center lg:w-1/2 lg:justify-center">
            {data?.mainImage && (
              <HeroImage
                src={urlFor(data.mainImage)
                  .width(800)
                  .height(800)
                  .format('webp')
                  .url()}
                alt={data.name || 'Profile Image'}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero
```

### Langkah 2: Mengembalikan Kartu Portofolio Website pada Seksi Proyek
Buka `src/components/features/projects/Projects.tsx`, kembalikan mapping data menjadi langsung menggunakan `data`:
```tsx
const projects: ProjectData[] = data || []
```

### Langkah 3: Mengaktifkan Kembali Seluruh Seksi pada Layout Utama
Buka `src/components/layout/HomeLayout.tsx`, impor dan pasang kembali seksi:
```tsx
import { Navbar, SectionWrapper } from '@/components/layout'
import Hero from '@/components/features/hero'
import Projects from '@/components/features/projects'
import Contact from '@/components/features/contact'
import Education from '@/components/features/education'
import Experience from '@/components/features/experience'
import Skillset from '@/components/features/skillset'
```
Di dalam tag `<main>`:
```tsx
<SectionWrapper id="experience">
  <Experience />
</SectionWrapper>

<SectionWrapper id="education">
  <Education />
</SectionWrapper>

<SectionWrapper id="contact">
  <Contact />
</SectionWrapper>
```

### Langkah 4: Mengembalikan Menu Navigasi & Brand
Buka `src/components/layout/Navbar.tsx`:
1. Ubah teks brand:
```tsx
<div className="text-xl font-bold tracking-tighter">Rizki</div>
```
2. Kembalikan array `navLinks`:
```tsx
const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skillset' },
  { name: 'Experience', href: '#experience' },
  { name: 'Education', href: '#education' },
  { name: 'Contact', href: '#contact' },
]
```

### Langkah 5: Mengembalikan Metadata HTML
Buka `index.html`:
```html
<title>Rizki Kosasih | Full-Stack & Backend Engineer</title>
<meta
  name="description"
  content="Portfolio profesional Rizki Kosasih - Membangun solusi web modern dengan React, TypeScript, dan Node.js."
/>
<meta property="og:title" content="Rizki Kosasih | Portfolio" />
<meta property="og:image" content="/og-image.png" />
```
