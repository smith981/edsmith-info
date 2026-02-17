import SectionWrapper from '../ui/SectionWrapper'
import SkillBadge from '../ui/SkillBadge'
import { skills } from '../../data/content'

export default function Skills() {
  return (
    <SectionWrapper id="skills" title="Skills" className="bg-gray-50 dark:bg-gray-900">
      <div className="grid gap-8 sm:grid-cols-2">
        {skills.map((group) => (
          <div key={group.category}>
            <h3 className="mb-3 text-lg font-semibold text-gray-900 dark:text-white">
              {group.category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <SkillBadge key={item} name={item} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  )
}
