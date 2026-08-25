# Panduan Penyamaran Data dan Pemulihan Publikasi

Dokumen ini memuat daftar komponen dan data yang disembunyikan untuk keperluan proteksi privasi, serta prosedur teknis untuk mengaktifkan kembali tampilan saat siap dipublikasikan ulang.

---

## 1. Daftar Elemen dan Data yang Disembunyikan

### A. Komponen Antarmuka (UI)
1. **Seksi Contact, Education, dan Experience**:
   - Berkas: `src/components/layout/HomeLayout.tsx`
   - Kondisi saat ini: Pemanggilan `<Contact />`, `<Education />`, dan `<Experience />` dilepas dari pohon render utama.
2. **Navigasi Header**:
   - Berkas: `src/components/layout/Navbar.tsx`
   - Kondisi saat ini: Entri `Contact`, `Education`, dan `Experience` dihapus dari array `navLinks`. Brand nama diubah dari `Rizki` menjadi `Portfolio`.
3. **Tombol Unduh CV, Foto Profil, dan Nama Hero**:
   - Berkas: `src/components/features/hero/Hero.tsx`
   - Kondisi saat ini: Parameter `name` dan `bio` di-hardcode ke nilai anonim, `resumeUrl` ditiadakan, dan rendering `HeroImage` dinonaktifkan.
4. **Sanitasi Proyek dan Thumbnail**:
   - Berkas: `src/components/features/projects/Projects.tsx`
   - Kondisi saat ini: Proyek WhatsApp CRM difilter keluar, link GitHub personal ditiadakan, dan gambar thumbnail bertuliskan nama asli digantikan dengan placeholder.

### B. Metadata Dokumen Global
- Berkas: `index.html`
- Kondisi saat ini: Tag `<title>`, `<meta name="description">`, dan tag OpenGraph (`og:title`) diubah menjadi teks generik tanpa nama personal.

### C. Berkas Data Mock Lokal
1. `src/mocks/hero.mock.json`: Properti `name` disamarkan menjadi `Software Engineer`, field `resume` dan `mainImage` dihapus, serta teks bio dinetralkan.
2. `src/mocks/contact.mock.json`: Field `email`, `whatsapp`, `github`, dan `linkedin` dikosongkan.
3. `src/mocks/projects.mock.json`: Properti `github` dan `demo` yang memuat URL personal dihapus, serta entri proyek `CRM Web Whatsapp` dihilangkan.

---

## 2. Prosedur Pemulihan Publikasi (Restore / Unhide)

Saat kondisi telah kondusif dan portofolio siap dipublikasikan kembali, ikuti petunjuk teknis berikut:

### Langkah 1: Mengaktifkan Kembali Seksi pada Layout Utama
Buka `src/components/layout/HomeLayout.tsx`, tambahkan kembali import dan elemen seksi:
```tsx
import { Navbar, SectionWrapper } from '@/components/layout'
import Hero from '@/components/features/hero'
import Projects from '@/components/features/projects'
import Contact from '@/components/features/contact'
import Education from '@/components/features/education'
import Experience from '@/components/features/experience'
import Skillset from '@/components/features/skillset'
```
Tambahkan elemen pembungkus di dalam tag `<main>`:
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

### Langkah 2: Mengembalikan Menu Navigasi & Brand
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

### Langkah 3: Mengaktifkan Fitur Unduh CV dan Foto Profil
Buka `src/components/features/hero/Hero.tsx`:
1. Tambahkan kembali import pembantu:
```tsx
import { heroQuery, getFileUrl, urlFor } from '@/lib/sanity'
import HeroImage from './HeroImage'
```
2. Teruskan prop `resumeUrl` dan render kembali `HeroImage`:
```tsx
<HeroContent
  name={data.name || 'Developer'}
  bio={data.bio || 'Membangun sistem skalabel.'}
  resumeUrl={
    data.resume?.asset?._ref
      ? getFileUrl(data.resume.asset._ref)
      : undefined
  }
/>
```
```tsx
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
```

### Langkah 4: Mengembalikan Metadata HTML
Buka `index.html`, sesuaikan kembali tag `<title>` dan tag OpenGraph dengan nama lengkap asli:
```html
<title>Rizki Kosasih | Full-Stack & Backend Engineer</title>
<meta
  name="description"
  content="Portfolio profesional Rizki Kosasih - Membangun solusi web modern dengan React, TypeScript, dan Node.js."
/>
<meta property="og:title" content="Rizki Kosasih | Portfolio" />
```

### Langkah 5: Mengisi Kembali Data Mock Lokal
1. `src/mocks/hero.mock.json`: Tambahkan kembali nama asli, referensi asset CV PDF, foto, dan bio lengkap.
2. `src/mocks/contact.mock.json`: Isi kembali email, LinkedIn, WhatsApp URL, dan profil GitHub.
3. `src/mocks/projects.mock.json`: Masukkan kembali properti `github`, `demo`, serta entri proyek `CRM Web Whatsapp`.

---

## 3. Repositori GitHub Terkait yang Perlu Dikelola
Pastikan visibilitas 4 repositori berikut disesuaikan kembali di dashboard GitHub saat publikasi ulang:
- `portfolio`
- `laravel-task-api`
- `movie-app`
- `crm-web-whatsapp`
