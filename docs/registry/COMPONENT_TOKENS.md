# Component Tokens

Spesifikasi token komponen dan konfigurasi antarmuka berstandar WCAG AA/AAA dan keterbacaan luar ruangan (*sunlight legibility*):

## 1. Tipografi Modular Geist
- **Font Family**: `Geist Variable` (`var(--font-sans)`).
- **Display Heading**: `text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tighter`.
- **Section Heading (H2)**: `text-3xl sm:text-4xl font-bold tracking-tighter`.
- **Card Heading (H3)**: `text-lg sm:text-xl font-bold tracking-tight`.
- **Body Regular**: `text-sm sm:text-base leading-relaxed text-muted-foreground`.
- **Caption / Metadata**: `text-xs font-semibold uppercase tracking-wider`.

## 2. Token Kontras Warna (OKLCH)
- **Mode Terang**:
  - `--background`: `oklch(0.96 0 0)` (kanvas netral off-white, eliminasi silau layar penuh)
  - `--foreground`: `oklch(0.12 0 0)` (kontras > 13:1 terhadap kanvas)
  - `--card`: `oklch(1 0 0)` (kartu elevasi putih bersih)
  - `--muted-foreground`: `oklch(0.38 0 0)` (kontras > 7.5:1, stabil di bawah paparan sinar matahari)
  - `--border`: `oklch(0.88 0 0)` (kontras batas non-teks lembut)
  - `--primary`: `oklch(0.48 0.22 265)`
- **Mode Gelap**:
  - `--background`: `oklch(0.12 0 0)`
  - `--foreground`: `oklch(0.985 0 0)`
  - `--card`: `oklch(0.17 0 0)`
  - `--muted-foreground`: `oklch(0.78 0 0)` (kontras > 7:1)
  - `--border`: `oklch(1 0 0 / 16%)`
  - `--primary`: `oklch(0.72 0.18 265)`

## 3. Batas Geometri & Radius
- **Border Radius Standar**: `rounded-2xl` (`1rem`) untuk kartu utama.
- **Button Radius**: `rounded-full` untuk call-to-action primer dan sekunder.
- **Badge Radius**: `rounded-md` atau `rounded-full` dengan padding terukur.

## 4. Standar Mikro-Interaksi
- **Durasi Transisi**: 150ms - 250ms.
- **Kurva Percepatan**: `cubic-bezier(0.16, 1, 0.3, 1)` atau `ease-out`.
- **Akselerasi GPU**: Dibatasi hanya pada `transform` (`translate`, `scale`) dan `opacity`.

## 5. Standar Spasi & Ritme Vertikal
- **Section Padding**: `py-12 md:py-16` (`3rem` - `4rem`) pada komponen pembungkus seksi untuk mempertahankan akumulasi jarak vertikal antar-seksi pada rentang 96px - 128px.
- **Section Container**: `max-w-7xl` dengan padding horizontal `px-6`.
