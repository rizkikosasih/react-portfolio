export interface ProjectData {
  title: string
  description?: string
  image?: string
  tags?: string[]
  github?: string
  demo?: string
  primaryStack?: string
  order?: number
}

export const projectsData: ProjectData[] = [
  {
    title: 'Portofolio Website',
    description:
      'Aplikasi portofolio web responsif yang dibangun menggunakan React 19, TypeScript, dan Tailwind CSS v4. Mengimplementasikan arsitektur Content-as-Code statis dengan isolasi modul data terpusat dan animasi micro-interaction berbasis Framer Motion.',
    image: '/images/projects/portfolio.png',
    primaryStack: 'REACT + TYPESCRIPT',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Vite'],
    github: 'https://github.com/rizkikosasih/portfolio',
    order: 1,
  },
  {
    title: 'Task Management API',
    description:
      'RESTful API untuk pengelolaan tugas dan proyek tim. Dilengkapi autentikasi token berbasis Laravel Sanctum, kontrol akses berbasis peran (RBAC) via Spatie, pelacakan waktu tugas, dan automated testing pipeline GitHub Actions.',
    image: '/images/projects/task-management.png',
    primaryStack: 'Laravel',
    tags: ['Laravel', 'MySQL', 'Sanctum', 'Spatie Roles', 'Github Actions'],
    github: 'https://github.com/rizkikosasih/laravel-task-api',
    order: 2,
  },
  {
    title: 'CineGallery',
    description:
      'Aplikasi katalog dan informasi film berbasis web yang memanfaatkan API TMDB publik. Mengimplementasikan state management client-side menggunakan Zustand, caching data server menggunakan TanStack Query, dan validasi skema runtime menggunakan Zod.',
    image: '/images/projects/cinegallery.jpg',
    primaryStack: 'REACT TS',
    tags: [
      'React',
      'Vite',
      'Tailwind CSS',
      'TypeScript',
      'Zustand',
      'TanStack Query',
      'TMDB API',
      'Zod',
    ],
    github: 'https://github.com/rizkikosasih/movie-app',
    demo: 'https://cinematic-gallery.vercel.app/',
    order: 3,
  },
  {
    title: 'CRM Web WhatsApp',
    description:
      'Aplikasi operasional customer relationship management (CRM) yang terintegrasi dengan WhatsApp Web untuk mengelola pesan pelanggan, riwayat tindak lanjut, dan analitik interaksi tim melalui antarmuka responsif AdminLTE.',
    image: '/images/projects/crm-whatsapp.png',
    primaryStack: 'LARAVEL + LIVEWIRE',
    tags: ['Laravel', 'Livewire', 'MySQL', 'AdminLTE', 'Bootstrap', 'Jquery'],
    github: 'https://github.com/rizkikosasih/crm-web-whatsapp',
    order: 4,
  },
]
