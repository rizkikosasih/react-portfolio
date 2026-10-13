import { skillsData } from '@/data'
import { SectionHeader } from '@/components/layout'
import SkillGrid from './SkillGrid'

const Skillset = () => {
  return (
    <div className="relative">
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-size-[40px_40px]" />

      <SectionHeader
        title="Keahlian Teknis"
        subtitle="Bahasa pemrograman, framework, basis data, dan alat pengembangan yang digunakan dalam produksi."
      />

      <SkillGrid skills={skillsData} />
    </div>
  )
}

export default Skillset
