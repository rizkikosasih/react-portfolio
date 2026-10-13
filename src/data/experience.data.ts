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
      'Memegang tanggung jawab rekayasa perangkat lunak secara menyeluruh (full-stack end-to-end) di software house penyedia solusi digital untuk membangun produk dan sistem klien enterprise.\n\nMerancang dan membangun arsitektur RESTful API transaksi tinggi menggunakan NestJS dan Laravel dengan validasi skema ketat (DTO/Form Request), autentikasi terproteksi, serta pemisahan lapisan domain bisnis terstruktur.\n\nMelakukan pemodelan basis data relasional (PostgreSQL & MySQL), perancangan skema multi-entitas, optimasi indeks kueri, serta integrasi antarmuka web modern berbasis TypeScript dan Tailwind CSS.',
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
      'Mengembangkan dan memelihara modul JP Berkala pada aplikasi internal berbasis PHP untuk kebutuhan operasional jaminan pensiun BPJS Ketenagakerjaan.\n\nMembangun layanan middleware Node.js (Express) untuk integrasi dokumen pelaporan operasional (PDF & Excel) menggunakan JSReport Server.\n\nMengimplementasikan unit testing, mengintegrasikan API internal antar-layanan, serta memantau pipeline otomatisasi CI/CD Jenkins dari branch development hingga server DEV dalam siklus kerja Agile/Scrum.',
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
      'Mengembangkan modul penanganan perkara tindak pidana umum pada sistem internal DASKRIMTI (Kejaksaan Agung RI) menggunakan framework Yii2 dan basis data PostgreSQL.\n\nMembangun fitur otomatisasi ekspor dokumen administrasi persuratan dan modul impor berkas digital untuk efisiensi kearsipan hukum.\n\nMengembangkan antarmuka fungsional berbasis jQuery dan Bootstrap yang terintegrasi dengan validasi data backend.',
    technologies: ['PHP', 'Yii2', 'Bootstrap', 'Jquery', 'PostgreSQL'],
    order: 3,
  },
  {
    _id: 'gogobli',
    company: 'PT Gogobli Asia Teknologi',
    role: 'Backend PHP Programmer',
    date: 'Mei 2021 - April 2024',
    description:
      'Mengembangkan modul operasional utama e-commerce B2B farmasi, meliputi manajemen katalog produk, penanganan stok inventaris, dan alur pemrosesan pesanan menggunakan PHP dan MySQL.\n\nMembangun integrasi REST API dengan sistem pihak ketiga untuk sinkronisasi data transaksi serta fitur otomatisasi notifikasi email sistem.\n\nMengembangkan fitur pelaporan dinamis (ekspor Excel & CSV) untuk kebutuhan rekonsiliasi data dan analisis operasional tim bisnis.',
    technologies: ['PHP', 'Bootstrap', 'Jquery', 'MySQL'],
    order: 4,
  },
]
