import type { ReactNode } from 'react'

export default function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-charcoal/20 py-12 md:py-16">
      <h2 id={`${id}-title`} className="label mb-9 text-plum">
        {title}
      </h2>
      {children}
    </section>
  )
}
