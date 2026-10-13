# Module Boundary Map

Peta batasan modul dan ketergantungan komponen:

- `src/components/layout/`: Orkestrasi navigasi global (`Navbar`) dan struktur halaman (`HomeLayout`, `SectionWrapper`).
- `src/components/features/`: Modul domain spesifik per seksi konten (`hero`, `projects`, `skillset`, `experience`, `education`, `contact`).
- `src/components/ui/`: Komponen UI atomik dasar dan tombol utilitas.
- `src/data/`: Modul sumber data statis terpusat bertipe TypeScript (`Content-as-Code`).

