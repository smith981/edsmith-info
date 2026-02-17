import SectionWrapper from '../ui/SectionWrapper'
import { about } from '../../data/content'

export default function About() {
  return (
    <SectionWrapper id="about" title="About Me">
      <div className="mx-auto max-w-3xl space-y-4">
        {about.map((paragraph, i) => (
          <p key={i} className="text-lg leading-relaxed text-gray-600 dark:text-gray-400">
            {paragraph}
          </p>
        ))}
      </div>
    </SectionWrapper>
  )
}
