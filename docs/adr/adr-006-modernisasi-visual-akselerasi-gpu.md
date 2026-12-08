# ADR-006: Modernisasi Visual UI/UX, Eliminasi Klise AI, dan Akselerasi GPU

- **Tanggal**: 2026-10-13
- **Status**: Diterima
- **Konteks**: Antarmuka sebelumnya memuat ornamen klise AI generatif (pendaran neon, palet warna jenuh berlebihan, blob blur bertumpuk), memicu layout reflow pada animasi accordion dan progress bar, serta memiliki rasio kontras teks yang rentan pudar di bawah sinar matahari luar ruangan.
- **Alternatif**: Mempertahankan tata letak visual lama dengan penyesuaian kontras minimal, atau merombak token visual dan mekanisme animasi agar murni berakselerasi GPU dan bebas reflow.
- **Keputusan**: Mengeliminasi token `--primary-glow`, menyesuaikan token OKLCH pada `src/styles/index.css` ke standar rasio kontras WCAG AAA (*outdoor sunlight legibility*), merestrukturisasi Bento Grid ke empat klaster domain fungsional simetris, mengganti animasi dimensi Framer Motion menjadi ekspansi CSS Grid (`grid-template-rows`) dan GPU `scaleX` bebas reflow, menyajikan bingkai foto presisi serta thumbnail 16:10 bersih, dan melengkapi affordance navigasi drag-to-scroll serta tombol salin alamat surel.
- **Konsekuensi**: Tampilan antarmuka menjadi lebih terstruktur, keterbacaan tetap terjaga di lingkungan terang, frame rate interaksi stabil pada thread komposit GPU, dan tata letak seimbang di berbagai ukuran layar.
- **Status Implementasi**: Selaras dan aktif pada `src/styles/index.css`, `docs/registry/COMPONENT_TOKENS.md`, serta komponen pada `src/components/features/`.
