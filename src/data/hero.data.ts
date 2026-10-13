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
  bio: 'Backend & Full-Stack Engineer dengan 4+ tahun pengalaman dalam rekayasa aplikasi web berskala enterprise, arsitektur RESTful API, dan sistem pemrosesan transaksi tinggi di sektor software house, institusi hukum, dan layanan publik. Berfokus pada pengembangan backend modular menggunakan NestJS, Laravel, dan Node.js, pengelolaan basis data relasional (PostgreSQL, MySQL, Oracle DB), optimasi query, serta otomatisasi deployment berbasis Docker dan CI/CD.',
  image: '/images/profile.jpg',
  resumeUrl: '/documents/resume.pdf',
}
