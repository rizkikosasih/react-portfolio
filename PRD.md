# Product Requirements Document (PRD)

## 1. Deskripsi Produk

Platform portofolio profesional berbasis web responsif untuk menampilkan rekam jejak teknis, kapabilitas rekayasa perangkat lunak, dan seleksi karya proyek. Aplikasi dibangun menggunakan arsitektur Single Page Application (SPA) modern yang mengintegrasikan performa Vite, komponen reaktif React 19, utilitas visual Tailwind CSS v4, dan manajemen konten terpusat Content-as-Code berbasis TypeScript.

---

## 2. Arsitektur Teknologi

- **Core Framework**: React 19, Vite, TypeScript
- **Content Architecture**: Content-as-Code (`src/data/*.ts`)
- **Styling & UI Primitives**: Tailwind CSS v4, `@fontsource-variable/geist`, Lucide React (pemetaan statis tree-shakeable), komponen atomik HTML semantik murni
- **Motion & Interactions**: Framer Motion
- **Theme Management**: next-themes (Light / Dark mode berbasis `prefers-color-scheme`)
- **Asset Storage**: Direktori statis lokal `public/` (`public/images/`, `public/documents/`)

---

## 3. Spesifikasi Fungsional Antarmuka (The Scrolling Story)

### 3.1 Seksi Hero (`#about`)
- Menampilkan tipografi nama personal ("Rizki Kosasih"), badge peran (`heroData.role`), ringkasan profil (`heroData.bio`), foto profil personal, kartu posisi aktif yang mengonsumsi data dari `experience.data.ts`, indikator status ketersediaan kerja pada navigasi dan bingkai foto, serta jalur statistik pengalaman (`HeroMetrics`: 4+ tahun pengalaman kerja, 4 institusi dan perusahaan, fokus Backend API & Data).
- Aksi ganda (*dual action*): tombol pintas penelusuran proyek ("Lihat Proyek") dan tombol unduh resume resmi (*Unduh CV*) yang merujuk pada berkas PDF lokal `public/documents/resume.pdf`.

### 3.2 Seksi Proyek (`#projects`)
- Galeri proyek berbasis *horizontal snap-scrolling* dengan dukungan interaksi geser kursor (*mouse drag-to-scroll*) dan gestur sentuh *mobile*.
- Kartu proyek menampilkan thumbnail visual, tag teknologi utama, deskripsi fungsional, indikator posisi item, serta tautan langsung ke repositori GitHub dan demo aplikasi publik.

### 3.3 Seksi Keahlian Teknis (`#skillset`)
- Tata letak *Bento Grid* yang mengelompokkan spesialisasi teknologi: Backend, Frontend, Database, dan Dev Tools.
- Indikator visual keahlian dengan animasi mikro saat elemen memasuki *viewport*.

### 3.4 Seksi Pengalaman Kerja (`#experience`)
- Pola *Single Open Accordion* (*exclusive-open*) untuk menjaga fokus pembacaan riwayat karir.
- Menampilkan nama perusahaan, rentang periode kerja, posisi/peran teknis, deskripsi pencapaian arsitektur, dan lencana tumpukan teknologi yang digunakan.

### 3.5 Seksi Pendidikan (`#education`)
- Format daftar formal terstruktur yang menyajikan riwayat institusi akademik, konsentrasi keilmuan, periode masa studi, dan catatan relevansi akademis terhadap karir rekayasa perangkat lunak.

### 3.6 Seksi Kontak (`#contact`)
- Seksi penutup (*Call to Action / CTA*) yang menyediakan kanal komunikasi profesional langsung: Surel, LinkedIn, GitHub, dan WhatsApp, disertai tombol aksi penyalinan alamat surel langsung (`Salin Alamat Surel`).
- Efek elevasi interaktif (*hover lift*) pada masing-masing kartu kanal sosial.

---

## 4. Spesifikasi Kontrak Data (Content-as-Code Schemas)

### 4.1 Modul `hero.data.ts`
- `name` (string): Nama lengkap profesional.
- `role` (string): Label jabatan atau spesialisasi profesional utama.
- `bio` (text): Ringkasan spesialisasi teknis.
- `image` (string): Path berkas foto profil lokal.
- `resumeUrl` (string): Path berkas CV lokal berformat PDF.

### 4.2 Modul `projects.data.ts`
- `title` (string): Nama proyek.
- `description` (text): Penjelasan teknis cakupan proyek.
- `image` (string): Path tangkapan layar antarmuka atau thumbnail proyek.
- `primaryStack` (string): Label kategori tumpukan teknologi dominan.
- `tags` (array of string): Daftar teknologi spesifik yang digunakan.
- `github` (url): Tautan repositori kode sumber.
- `demo` (url): Tautan rilis produksi aplikasi.
- `order` (number): Urutan penampilan pada katalog.

### 4.3 Modul `skills.data.ts`
- `title` (string): Nama teknologi atau alat rekayasa.
- `type` (string): Kategori keahlian (`Frontend`, `Backend`, `Database`, `Other`).
- `icon` (string): Pengidentifikasi ikon Lucide.
- `order` (object): Urutan prioritas render pada resolusi desktop dan mobile.

### 4.4 Modul `experience.data.ts`
- `_id` (string): Pengidentifikasi unik entri riwayat kerja.
- `company` (string): Nama organisasi atau institusi kerja.
- `role` (string): Jabatan atau peran teknis.
- `date` (string): Periode kerja.
- `description` (text): Rincian tanggung jawab dan dampak arsitektur teknis.
- `technologies` (array of string): Daftar teknologi relevan.
- `order` (number): Urutan kronologis riwayat karir.

### 4.5 Modul `education.data.ts`
- `_id` (string): Pengidentifikasi unik entri pendidikan.
- `school` (string): Nama institusi pendidikan.
- `major` (string): Program studi atau jurusan akademis.
- `period` (string): Periode masa pendidikan.
- `description` (text): Ringkasan catatan akademis.
- `order` (number): Urutan kronologis jenjang pendidikan.

### 4.6 Modul `contact.data.ts`
- `email` (string): Alamat surel aktif.
- `linkedin` (url): Tautan profil profesional LinkedIn.
- `github` (url): Tautan akun repositori GitHub.
- `whatsapp` (string): Nomor kontak komunikasi langsung.

---

## 5. Batasan Non-Fungsional & Kualitas Sistem

- **Aksesibilitas & Tipografi**: Skala tipografi modular berbasis `@fontsource-variable/geist` dengan token warna OKLCH berstandar rasio kontras tinggi WCAG AAA (*outdoor sunlight legibility*). Target sentuh pada perangkat seluler berukuran minimum 44x44 piksel.
- **Kinerja Animasi**: Seluruh transisi Framer Motion dibatasi pada properti GPU-accelerated (`transform` dan `opacity`), dilengkapi `viewport={{ once: true }}` dan kepatuhan terhadap `prefers-reduced-motion`.
- **Ketahanan Jaringan**: Mengonsumsi dataset statis lokal secara sinkron sehingga tidak bergantung pada konektivitas jaringan atau ketersediaan endpoint pihak ketiga.
- **Kebersihan Dependensi & Publikasi**: Dependensi runtime dikelola lokal tanpa paket CLI generator pada `dependencies` produksi, melewati audit kerentanan nol temuan, dan dipublikasikan otomatis ke produksi melalui Vercel dari branch `main`.

