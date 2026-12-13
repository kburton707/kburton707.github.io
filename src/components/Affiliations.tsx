import { affiliations } from '../content'

export default function Affiliations() {
  return (
    <ul
      aria-label="Institutions in this profile"
      className="flex flex-wrap items-center gap-x-8 gap-y-6 border-t border-charcoal/20 py-8 xl:justify-between"
    >
      {affiliations.map((logo) => (
        <li key={logo.src} className={logo.background ? 'p-2' : ''} style={{ backgroundColor: logo.background }}>
          <img
            src={logo.src}
            alt={logo.alt}
            width={logo.width}
            height={logo.height}
            className="block"
            style={{ height: logo.size, width: (logo.size * logo.width) / logo.height }}
          />
        </li>
      ))}
    </ul>
  )
}
