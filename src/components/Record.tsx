import type { Entry } from '../content'
import ExternalAnchor from './ExternalAnchor'

/** CV-style list: dates in a left column, details on the right. */
export default function Record({ entries }: { entries: Entry[] }) {
  return (
    <div className="space-y-8">
      {entries.map((e) => (
        <article key={e.title} className="row">
          <p className="meta">{e.dates}</p>
          <div className={e.dates ? '' : 'md:col-start-2'}>
            <h3 className="text-[1.4rem] leading-snug font-semibold">{e.title}</h3>
            {e.place && <p className="text-muted">{e.place}</p>}
            {e.text && <p className="mt-2 max-w-[66ch]">{e.text}</p>}
            {e.bullets && (
              <ul className="mt-2 max-w-[66ch] list-disc space-y-1 pl-5">
                {e.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            )}
            {e.link && (
              <ExternalAnchor href={e.link.href} className="link mt-2 inline-block">
                {e.link.label}
              </ExternalAnchor>
            )}
          </div>
        </article>
      ))}
    </div>
  )
}
