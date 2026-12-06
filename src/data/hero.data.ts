export interface HeroData {
  name: string
  role: string
  bio: string
  image: string
  resumeUrl: string
}

export const heroData: HeroData = {
  name: 'Rizki Kosasih',
  role: 'Backend Developer',
  bio: 'Backend Developer dengan pengalaman lebih dari 4 tahun membangun RESTful API, sistem transaksi basis data, dan aplikasi web enterprise. Menangani perancangan layanan server dan skema data menggunakan NestJS, Laravel, PostgreSQL, dan container Docker.',
  image: '/images/profile.jpg',
  resumeUrl: '/documents/resume.pdf',
}
