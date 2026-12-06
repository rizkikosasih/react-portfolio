---
name: react
description: Standar arsitektur komponen React 19, custom hooks, konsumsi data Content-as-Code, efisiensi render, dan integrasi Framer Motion pada Vite SPA. Gunakan saat membuat, meninjau, atau menyunting komponen React.
---

# React Best Practices & Architecture Guide

Panduan pengembangan komponen dan penulisan kode React untuk aplikasi Single Page Application (SPA) berbasis Content-as-Code.

---

## 1. Arsitektur Komponen & Dekomposisi Modular

- Pisahkan tanggung jawab komponen secara eksplisit (*Single Responsibility Principle*).
- Komponen fitur mengonsumsi data statis secara sinkron dari modul `@/data`, sedangkan sub-komponen penyaji bertugas menampilkan antarmuka visual melalui props eksplisit.
- Batasi panjang fungsi render komponen maksimal 20-30 baris eksekusi.
- Ekstraksi logika kompleks atau kalkulasi state ke dalam custom hook mandiri.

Pemisahan komponen penyaji:

```tsx
import type { ProjectData } from './project.types'

interface ProjectCardProps {
  project: ProjectData
}

export const ProjectCard = ({ project }: ProjectCardProps) => {
  return (
    <article className="bg-card rounded-2xl border p-6">
      <h3 className="text-xl font-bold">{project.title}</h3>
      <p className="text-muted-foreground mt-2 text-sm">
        {project.description}
      </p>
    </article>
  )
}
```

---

## 2. Disiplin Hooks & Pengelolaan State

- **`useState`**: Gunakan bentuk inisialisasi fungsi `useState(() => initialValue)` hanya jika nilai awal memerlukan komputasi berat.
- **`useRef`**: Manfaatkan `useRef` untuk nilai yang tidak memicu render ulang (seperti koordinat drag, flag isDragging, interval timer, atau elemen DOM).
- **`useCallback`**: Wajib digunakan untuk fungsi penangan event yang diteruskan sebagai properti ke komponen turunan yang di-memoize atau terdaftar di listener eksternal.
- **`useEffect` Cleanup**: Seluruh penambahan *event listener* peramban, timer, atau subscription wajib menyertakan fungsi pembersih (*cleanup function*).

Pola pembersihan event listener:

```tsx
import { useEffect, useRef } from 'react'

export const useScrollSync = () => {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const handleWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        e.preventDefault()
      }
    }

    el.addEventListener('wheel', handleWheel, { passive: false })

    return () => {
      el.removeEventListener('wheel', handleWheel)
    }
  }, [])

  return containerRef
}
```

---

## 3. Konsumsi Data Sinkron (Content-as-Code) & Tree-Shaking Aset

- Seluruh dataset konten dikelola terpusat di `@/data` (`heroData`, `projectsData`, `skillsData`, `experienceData`, `educationData`, `contactData`).
- Dilarang meng-hardcode nama, jabatan, bio, atau entri pengalaman kerja di JSX apabila data sudah tersedia di `@/data`.
- Tangani akses elemen array dengan *null-guard* eksplisit tanpa non-null assertion `!` atau tipe `any`.
- Gunakan peta kamus ikon statis (`Record<string, LucideIcon>`) agar bundler dapat melakukan tree-shaking; dilarang mengimpor wildcard seluruh pustaka ikon.
- Gunakan elemen HTML semantik murni pada komponen atomik (`Button`, `Badge`) tanpa wrapper slot pihak ketiga yang tidak terpakai.

Pola konsumsi data sinkron dengan null-guard:

```tsx
import { experienceData } from '@/data'

export const ActiveRoleSummary = () => {
  const activeExperience =
    experienceData.find((item) => item.order === 1) ?? experienceData[0]

  if (!activeExperience) {
    return null
  }

  return (
    <div>
      <div>{activeExperience.role}</div>
      <div>{activeExperience.company}</div>
    </div>
  )
}
```

Pola kamus ikon statis tree-shakeable:

```tsx
import { Database, Server, Terminal, type LucideIcon } from 'lucide-react'

const iconMap: Record<string, LucideIcon> = {
  database: Database,
  server: Server,
  terminal: Terminal,
}
```

---

## 4. Disiplin Animasi Framer Motion & CSS

- Batasi animasi pada properti akselerasi perangkat keras: `transform` (`x`, `y`, `scale`, `scaleX`, `rotate`) dan `opacity`.
- Dilarang menganimasikan `height`, `width`, `top`, `left`, `margin`, atau `padding` karena memicu kalkulasi ulang tata letak dokumen (*reflow*).
- Gunakan transisi CSS Grid (`grid-template-rows`) untuk ekspansi accordion bebas reflow dan properti `scaleX` untuk indikator progres galeri.
- Gunakan `viewport={{ once: true }}` pada komponen yang diamati saat masuk viewport serta patuhi preferensi `prefers-reduced-motion`.
- Pastikan interaktivitas klik pada elemen turunan tidak terhambat saat operasi drag berlangsung melalui penanganan `onClickCapture`.

Pola penanganan interaksi klik saat drag:

```tsx
const handleClickCapture = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
  if (isDragging.current) {
    e.preventDefault()
    e.stopPropagation()
  }
}, [])
```

---

## 5. Type Safety & Standarisasi Antarmuka

- Seluruh properti komponen wajib memiliki definisi `interface` eksplisit.
- Dilarang menggunakan tipe `any` atau manipulasi tipe tanpa validasi runtime.
- Hindari mutasi objek props secara langsung.
- Gunakan import tipe eksplisit dengan sintaks `import type`.
