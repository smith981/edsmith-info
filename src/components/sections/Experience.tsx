import SectionWrapper from '../ui/SectionWrapper'
import { experience } from '../../data/content'

export default function Experience() {
  return (
    <SectionWrapper id="experience" title="Experience">
      <div className="space-y-8">
        {experience.map((job, i) => (
          <div
            key={i}
            className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900"
          >
            <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {job.role}
                </h3>
                <p className="text-primary-600 dark:text-primary-400">{job.company}</p>
              </div>
              <span className="text-sm text-gray-500 dark:text-gray-400">{job.period}</span>
            </div>
            <p className="mb-4 text-gray-600 dark:text-gray-400">{job.description}</p>
            <ul className="space-y-2">
              {job.highlights.map((item, j) => (
                <li key={j} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </SectionWrapper>
  )
}
