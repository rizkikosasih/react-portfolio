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
      'Website portofolio personal yang menampilkan proyek rekayasa sistem, pengalaman kerja, dan keahlian teknis. Dibangun menggunakan React 19, TypeScript, dan Tailwind CSS v4.',
    image: '/og-image.svg',
    primaryStack: 'REACT + TYPESCRIPT',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Vite'],
    github: 'https://github.com/rizkikosasih/react-portfolio',
    order: 1,
  },
  {
    title: 'Task Management System',
    description:
      'Aplikasi fullstack manajemen tugas multi-repo dengan Sanctum dan OAuth2, otorisasi RBAC/ABAC, papan Kanban interaktif, idempotensi, notifikasi in-app dan email, manajemen pengguna admin, serta profil mandiri di API /api/v1 OpenAPI 3.1. Dibangun dengan Laravel 12, React 19, TypeScript, MySQL 8, dan TanStack Query.',
    image: '/images/projects/task-management.svg',
    primaryStack: 'LARAVEL + REACT TS',
    tags: [
      'Laravel',
      'React',
      'TypeScript',
      'MySQL',
      'Sanctum',
      'TanStack Query',
      'GitHub Actions',
    ],
    github: 'https://github.com/rizkikosasih/workspace-task-management',
    order: 2,
  },
  {
    title: 'CineGallery',
    description:
      'Aplikasi penjelajah katalog film yang terintegrasi dengan API TMDB publik. Menggunakan TanStack Query untuk caching data server dan Zustand untuk pengelolaan state client.',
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
    github: 'https://github.com/rizkikosasih/react-movie-app',
    demo: 'https://cinematic-gallery.vercel.app/',
    order: 3,
  },
  {
    title: 'CRM Web WhatsApp',
    description:
      'Aplikasi CRM operasional untuk mengelola percakapan pelanggan, riwayat komunikasi, dan alur follow-up tim penjualan melalui integrasi WhatsApp Web.',
    image: '/images/projects/crm-whatsapp.png',
    primaryStack: 'LARAVEL + LIVEWIRE',
    tags: ['Laravel', 'Livewire', 'MySQL', 'AdminLTE', 'Bootstrap', 'Jquery'],
    github: 'https://github.com/rizkikosasih/laravel-crm-whatsapp',
    order: 4,
  },
  {
    title: 'User Management System',
    description:
      'Aplikasi fullstack manajemen pengguna berbasis multi-repo dengan autentikasi JWT, rotasi refresh token Redis, otorisasi RBAC/FGAC, audit trail atomik, dan ekspor CSV streaming. Dirancang menggunakan Express, TypeScript, Prisma, MySQL 8, React 19, dan orkestrasi Docker Compose.',
    image: '/images/projects/user-management.svg',
    primaryStack: 'EXPRESS + REACT TS',
    tags: [
      'Express',
      'TypeScript',
      'Prisma',
      'MySQL',
      'Redis',
      'React',
      'Docker',
    ],
    github: 'https://github.com/rizkikosasih/workspace-user-management',
    order: 5,
  },
]
