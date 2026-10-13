export interface EducationData {
  _id?: string
  school: string
  major?: string
  period: string
  description: string
  order?: number
}

export const educationData: EducationData[] = [
  {
    _id: 'swadharma',
    school: 'Institut Teknologi dan Bisnis Swadharma',
    major: 'Sarjana Komputer (S1) - Teknik Informatika',
    period: '2014 - 2021',
    description:
      'Fokus studi pada rekayasa perangkat lunak, perancangan basis data relasional, pemrograman berorientasi objek, dan arsitektur web modern. Menyelesaikan tugas akhir mengenai sistem informasi berbasis web.',
    order: 1,
  },
  {
    _id: 'smk',
    school: 'SMK YPI IPPI Petojo',
    major: 'Administrasi Perkantoran',
    period: '2011 - 2014',
    description:
      'Pendidikan vokasi tata kelola administrasi organisasi, korespondensi bisnis, dan manajemen kearsipan perkantoran.',
    order: 2,
  },
  {
    _id: 'smp',
    school: 'SMPN 72 Jakarta',
    period: '2008 - 2011',
    description:
      'Pendidikan menengah pertama dengan kurikulum sains dan matematika dasar.',
    order: 3,
  },
  {
    _id: 'sd',
    school: 'SDN 09 Jakarta',
    period: '2003 - 2008',
    description: 'Pendidikan dasar formal.',
    order: 4,
  },
]
