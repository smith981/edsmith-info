import type { ReactNode } from 'react'

interface SectionWrapperProps {
  id: string
  title: string
  children: ReactNode
  className?: string
}

export default function SectionWrapper({ id, title, children, className = '' }: SectionWrapperProps) {
  return (
    <section id={id} className={`py-20 ${className}`}>
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-12 text-center text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
          {title}
        </h2>
        {children}
      </div>
    </section>
  )
}
