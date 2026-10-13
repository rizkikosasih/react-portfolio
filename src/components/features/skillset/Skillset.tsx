import { skillsData } from '@/data'
import { SectionHeader } from '@/components/layout'
import SkillGrid from './SkillGrid'

const Skillset = () => {
  return (
    <div className="relative space-y-8">
      <SectionHeader
        title="Keahlian Teknis"
        subtitle="Bahasa pemrograman, framework, basis data, dan alat rekayasa perangkat lunak yang digunakan dalam produksi."
        className="mb-0"
      />

      <SkillGrid skills={skillsData} />
    </div>
  )
}

export default Skillset
