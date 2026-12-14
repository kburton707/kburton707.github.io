import { useEffect, useRef, useState } from 'react'

const items = [
  { id: 'about', label: 'Profile' },
  { id: 'education', label: 'Education' },
  { id: 'communication', label: 'Work experience' },
  { id: 'portfolio', label: 'Creative portfolio' },
  { id: 'awards', label: 'Honours' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'media', label: 'Press' },
  { id: 'looking-ahead', label: 'Looking ahead' },
]

/** Tracks which section is currently being read. */
function useActiveSection() {
  const [active, setActive] = useState(items[0].id)
  useEffect(() => {
    const update = () => {
      const page = document.documentElement
      // The last sections may be too short to ever reach the top of the window.
      if (window.innerHeight + window.scrollY >= page.scrollHeight - 2) {
        setActive(items[items.length - 1].id)
        return
      }
      const line = window.innerHeight * 0.3
      const passed = items.filter(
        ({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= line,
      )
      setActive(passed.at(-1)?.id ?? items[0].id)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])
  return active
}

/** Left-hand column on wide screens; a sticky scrollable bar on small ones. */
export default function SideNav() {
  const active = useActiveSection()
  const listRef = useRef<HTMLUListElement>(null)

  // On small screens, keep the current item visible within the bar.
  useEffect(() => {
    const list = listRef.current
    const link = list?.querySelector<HTMLElement>('[aria-current]')
    if (list && link) list.scrollTo({ left: link.offsetLeft - 20 })
  }, [active])

  return (
    <nav
      aria-label="Page sections"
      className="sticky top-0 z-10 -mx-5 border-b border-charcoal/20 bg-ivory sm:-mx-8 lg:top-20 lg:mx-0 lg:self-start lg:border-b-0"
    >
      <ul ref={listRef} className="relative flex overflow-x-auto px-3 sm:px-6 lg:block lg:overflow-visible lg:px-0">
        {items.map(({ id, label }) => (
          <li key={id} className="shrink-0">
            <a
              href={`#${id}`}
              aria-current={active === id ? 'location' : undefined}
              className="block border-b-2 border-transparent px-2 py-3 text-sm whitespace-nowrap text-muted -outline-offset-2 hover:text-charcoal aria-[current]:border-plum aria-[current]:font-medium aria-[current]:text-plum lg:border-b-0 lg:border-l-2 lg:border-charcoal/15 lg:py-2 lg:pl-4 lg:whitespace-normal lg:aria-[current]:border-plum"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
