# Product Requirements Document (PRD)

## 1. Deskripsi Produk

Platform portofolio profesional berbasis web responsif untuk menampilkan rekam jejak teknis, kapabilitas rekayasa perangkat lunak, dan seleksi karya proyek. Aplikasi dibangun menggunakan arsitektur Single Page Application (SPA) modern yang mengintegrasikan performa Vite, komponen reaktif React 19, utilitas visual Tailwind CSS v4, dan manajemen konten dinamis Headless Sanity CMS.

---

## 2. Arsitektur Teknologi

- **Core Framework**: React 19, Vite, TypeScript
- **Headless CMS**: Sanity.io (`@sanity/client`, `@sanity/image-url`)
- **Styling & UI Primitives**: Tailwind CSS v4, Radix UI primitives, Lucide React
- **Motion & Interactions**: Framer Motion
- **Theme Management**: next-themes (Light / Dark mode berbasis `prefers-color-scheme`)
- **Data Layer Architecture**: Dual Data Layer (Sanity API pada produksi, local JSON mock pada development)

---

## 3. Spesifikasi Fungsional Antarmuka (The Scrolling Story)

### 3.1 Seksi Hero (`#about`)
- Menampilkan tipografi nama personal ("Rizki Kosasih"), deskripsi peran rekayasa sistem, dan foto profil personal.
- Aksi ganda (*dual action*): tombol pintas penelusuran proyek ("View Projects") dan tombol unduh resume resmi (*Download CV*) yang merujuk pada berkas PDF di Sanity CDN.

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
- Seksi penutup (*Call to Action / CTA*) yang menyediakan kanal komunikasi profesional langsung: Surel, LinkedIn, GitHub, dan WhatsApp.
- Efek elevasi interaktif (*hover lift*) pada masing-masing kartu kanal sosial.

---

## 4. Spesifikasi Kontrak Data CMS (Sanity Schemas)

### 4.1 Dokumen `hero`
- `name` (string): Nama lengkap profesional.
- `bio` (text): Ringkasan spesialisasi teknis.
- `mainImage` (image): Aset foto profil personal.
- `resume` (file): Berkas CV berformat PDF.

### 4.2 Dokumen `project`
- `title` (string): Nama proyek.
- `description` (text): Penjelasan teknis cakupan proyek.
- `image` (image): Tangkapan layar antarmuka atau thumbnail proyek.
- `primaryStack` (string): Label kategori tumpukan teknologi dominan.
- `tags` (array of string): Daftar teknologi spesifik yang digunakan.
- `github` (url): Tautan repositori kode sumber.
- `demo` (url): Tautan rilis produksi aplikasi.
- `order` (number): Urutan penampilan pada katalog.

### 4.3 Dokumen `skill`
- `title` (string): Nama teknologi atau alat rekayasa.
- `type` (string): Kategori keahlian (`Frontend`, `Backend`, `Database`, `Other`).
- `icon` (string): Pengidentifikasi ikon Lucide.
- `order` (object): Urutan prioritas render pada resolusi desktop dan mobile.

### 4.4 Dokumen `experience`
- `company` (string): Nama organisasi atau institusi kerja.
- `role` (string): Jabatan atau peran teknis.
- `date` (string): Periode kerja.
- `description` (text): Rincian tanggung jawab dan dampak arsitektur teknis.
- `technologies` (array of string): Daftar teknologi relevan.
- `order` (number): Urutan kronologis riwayat karir.

### 4.5 Dokumen `education`
- `school` (string): Nama institusi pendidikan.
- `major` (string): Program studi atau jurusan akademis.
- `period` (string): Periode masa pendidikan.
- `description` (text): Ringkasan catatan akademis.
- `order` (number): Urutan kronologis jenjang pendidikan.

### 4.6 Dokumen `contact`
- `email` (string): Alamat surel aktif.
- `linkedin` (url): Tautan profil profesional LinkedIn.
- `github` (url): Tautan akun repositori GitHub.
- `whatsapp` (string): Nomor kontak komunikasi langsung.

---

## 5. Batasan Non-Fungsional & Kualitas Sistem

- **Aksesibilitas & Tipografi**: Skala tipografi modular berbasis Geist/Inter dengan rasio kontras warna memenuhi standar WCAG AA/AAA. Target sentuh pada perangkat seluler berukuran minimum 44x44 piksel.
- **Kinerja Animasi**: Seluruh transisi Framer Motion dibatasi pada properti GPU-accelerated (`transform` dan `opacity`), dilengkapi `viewport={{ once: true }}` dan kepatuhan terhadap `prefers-reduced-motion`.
- **Ketahanan Jaringan**: Mengonsumsi dataset statis lokal pada mode pengujian development guna mencegah *rate limiting* dan menghemat kuota transmisi Sanity Cloud API.
