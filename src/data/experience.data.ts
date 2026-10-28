export interface ExperienceData {
  _id: string
  company: string
  role: string
  date: string
  description: string
  technologies: string[]
  order?: number
}

export const experienceData: ExperienceData[] = [
  {
    _id: 'semesta-mahadata',
    company: 'PT Semesta Mahadata Indonesia',
    role: 'Backend / Full-Stack Developer',
    date: 'Juni 2026 - Sekarang',
    description:
      'Mengembangkan aplikasi web dan REST API untuk kebutuhan klien enterprise di software house.\n\nMembangun layanan backend menggunakan NestJS dan Laravel dengan validasi DTO, autentikasi terproteksi, dan struktur domain modular.\n\nMerancang skema basis data PostgreSQL dan MySQL, membuat indeks kueri, serta mengintegrasikan antarmuka web berbasis TypeScript dan Tailwind CSS.',
    technologies: [
      'NestJS',
      'TypeScript',
      'PHP',
      'Laravel',
      'PostgreSQL',
      'MySQL',
      'RESTful API',
      'Tailwind CSS',
      'Git',
    ],
    order: 1,
  },
  {
    _id: 'indocyber-bpjs',
    company: 'PT Indocyber Global Teknologi',
    role: 'PHP Developer',
    date: 'Mei 2025 - Juli 2025',
    description:
      'Mengembangkan dan memelihara modul JP Berkala pada aplikasi operasional jaminan pensiun BPJS Ketenagakerjaan berbasis PHP.\n\nMembangun middleware Node.js Express untuk integrasi dokumen pelaporan PDF dan Excel melalui JSReport Server.\n\nMenulis unit test, mengintegrasikan API internal antar-layanan, dan menjalankan verifikasi pada pipeline CI/CD Jenkins.',
    technologies: [
      'PHP',
      'Jquery',
      'NodeJS (ExpressJS)',
      'JSReport',
      'Oracle DB',
      'Jenkins',
    ],
    order: 2,
  },
  {
    _id: 'maxxima-kejaksaan',
    company: 'PT Maxxima Innovative Engineering',
    role: 'Web Programmer',
    date: 'Juni 2024 - Desember 2024',
    description:
      'Mengembangkan modul penanganan perkara tindak pidana umum pada sistem DASKRIMTI Kejaksaan Agung RI menggunakan Yii2 dan PostgreSQL.\n\nMembangun fitur ekspor dokumen persuratan dan impor berkas digital untuk kearsipan perkara hukum.\n\nMengintegrasikan antarmuka berbasis jQuery dan Bootstrap dengan validasi data backend.',
    technologies: ['PHP', 'Yii2', 'Bootstrap', 'Jquery', 'PostgreSQL'],
    order: 3,
  },
  {
    _id: 'gogobli',
    company: 'PT Gogobli Asia Teknologi',
    role: 'Backend PHP Programmer',
    date: 'Mei 2021 - April 2024',
    description:
      'Mengembangkan fitur backend e-commerce produk kesehatan dan kecantikan (B2B dan B2C), meliputi pengelolaan katalog produk, stok inventaris, dan alur pemrosesan pesanan menggunakan PHP dan MySQL.\n\nMengintegrasikan REST API pihak ketiga untuk sinkronisasi transaksi dan pengiriman notifikasi email sistem.\n\nMembangun fitur pelaporan ekspor Excel dan CSV untuk rekonsiliasi data operasional.',
    technologies: ['PHP', 'Bootstrap', 'Jquery', 'MySQL'],
    order: 4,
  },
]
