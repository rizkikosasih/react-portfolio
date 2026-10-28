export interface HeroData {
  name: string
  role: string
  bio: string
  image: string
  resumeUrl: string
}

export const heroData: HeroData = {
  name: 'Rizki Kosasih',
  role: 'Backend & Full-Stack Engineer',
  bio: 'Software engineer dengan pengalaman lebih dari 4 tahun membangun RESTful API, sistem transaksi basis data, dan aplikasi web enterprise. Berfokus pada arsitektur backend menggunakan NestJS, Laravel, PostgreSQL, dan infrastruktur container Docker.',
  image: '/images/profile.jpg',
  resumeUrl: '/documents/resume.pdf',
}
