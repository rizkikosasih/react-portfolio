---
name: react
description: Standar arsitektur komponen React 19, custom hooks, optimasi performa render, dan integrasi Framer Motion pada Vite SPA. Gunakan saat membuat, meninjau, atau menyunting komponen React.
---

# React Best Practices & Architecture Guide

Panduan pengembangan komponen dan penulisan kode React untuk aplikasi Single Page Application (SPA).

---

## 1. Arsitektur Komponen & Dekomposisi Modular

- Pisahkan tanggung jawab komponen secara eksplisit (*Single Responsibility Principle*).
- Komponen kontainer bertugas mengelola siklus data (*data fetching* / state), sedangkan sub-komponen bertugas menyajikan antarmuka visual.
- Batasi panjang fungsi render komponen maksimal 20-30 baris eksekusi.
- Ekstraksi logika kompleks atau kalkulasi data berat ke dalam custom hook mandiri.

Pemisahan komponen penyaji:

```tsx
import type { ProjectData } from './project.types'

interface ProjectCardProps {
  project: ProjectData
}

export const ProjectCard = ({ project }: ProjectCardProps) => {
  return (
    <article className="rounded-2xl border p-6 bg-card">
      <h3 className="text-xl font-bold">{project.title}</h3>
      <p className="text-sm text-muted-foreground mt-2">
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

## 3. Eliminasi Waterfalls & Pengambilan Data

- Hindari pemanggilan asinkron beruntun (*sequential awaits*) yang tidak saling bergantung.
- Gunakan `Promise.all` untuk operasi paralel.
- Dalam arsitektur SPA Vite, integrasikan pengambilan data melalui custom hook isolatif seperti `useSanity`.
- Hindari *inline fetch* langsung di dalam fungsi komponen tanpa enkapsulasi hook.

Pola pengambilan data paralel:

```ts
export const fetchInitialData = async () => {
  const [hero, projects] = await Promise.all([
    client.fetch(heroQuery),
    client.fetch(projectQuery)
  ])
  return { hero, projects }
}
```

---

## 4. Disiplin Animasi Framer Motion

- Batasi animasi pada properti akselerasi perangkat keras: `transform` (`x`, `y`, `scale`, `rotate`) dan `opacity`.
- Dilarang menganimasikan `height`, `width`, `top`, `left`, `margin`, atau `padding` karena memicu kalkulasi ulang tata letak dokumen (*reflow*).
- Gunakan `viewport={{ once: true }}` pada komponen yang diamati saat masuk viewport.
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
