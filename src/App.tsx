import Affiliations from './components/Affiliations'
import CopyEmailButton from './components/CopyEmailButton'
import CreativePortfolio from './components/CreativePortfolio'
import ExternalAnchor from './components/ExternalAnchor'
import Record from './components/Record'
import Section from './components/Section'
import SideNav from './components/SideNav'
import {
  awards,
  biography,
  communication,
  creativePortfolio,
  education,
  leadership,
  lookingAhead,
  portrait,
  press,
  site,
} from './content'

export default function App() {
  return (
    <div className="mx-auto w-full max-w-[78rem] px-5 sm:px-8 lg:grid lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-x-14">
      <a href="#main" className="sr-only bg-plum px-5 py-3 text-ivory focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Skip to content
      </a>

      <SideNav />

      <main id="main">
        <header id="about" className="grid items-start gap-10 py-12 md:grid-cols-[1fr_17rem] md:gap-14 md:py-20">
          <div className="order-2 md:order-1">
            <h1 className="text-[clamp(3rem,6vw,4.25rem)] text-plum">{site.name}</h1>
            <p className="mt-4 text-lg">MSc Student in Neuroscience, McGill University</p>
            <p className="text-muted">Integrated Program in Neuroscience · McCall MacBain Scholar (2026)</p>
            <p className="mt-5 font-serif text-[1.5rem] leading-snug text-plum italic">
              Curious about the mind. Committed to people.
            </p>
            <div className="mt-5 max-w-[60ch] space-y-4">
              {biography.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <ul className="mt-6 space-y-2.5">
              {site.linkedin && (
                <li>
                  <ExternalAnchor href={site.linkedin} className="link">LinkedIn</ExternalAnchor>
                </li>
              )}
              {site.email && (
                <li className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  <span className="text-sm text-muted">Academic / research contact:</span>
                  <a href={`mailto:${site.email}`} className="link">{site.email}</a>
                  <CopyEmailButton email={site.email} />
                </li>
              )}
              {creativePortfolio.email && (
                <li className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  <span className="text-sm text-muted">Creative / professional contact:</span>
                  <a href={`mailto:${creativePortfolio.email}`} className="link">{creativePortfolio.email}</a>
                  <CopyEmailButton email={creativePortfolio.email} />
                </li>
              )}
            </ul>
          </div>
          <div className="order-1 flex flex-col items-start gap-3 md:order-2">
            <img
              src={portrait.src}
              srcSet={portrait.srcSet}
              sizes="(min-width: 768px) 272px, 224px"
              alt={portrait.alt}
              width={640}
              height={800}
              fetchPriority="high"
              className="h-auto w-56 md:w-full"
            />
            {(site.resumeUrl || site.cvUrl) && (
              <div className="flex flex-col gap-1.5 text-sm">
                {site.resumeUrl && (
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                    <a href={site.resumeUrl} target="_blank" rel="noopener noreferrer" className="link">
                      View Resume (PDF)
                    </a>
                    <a href={site.resumeUrl} download="Kayla-Burton-Resume.pdf" className="link">
                      Download
                    </a>
                  </div>
                )}
                {site.cvUrl && (
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                    <a href={site.cvUrl} target="_blank" rel="noopener noreferrer" className="link">
                      View CV (PDF)
                    </a>
                    <a href={site.cvUrl} download="Kayla-Burton-CV.pdf" className="link">
                      Download
                    </a>
                  </div>
                )}
              </div>
            )}
          </div>
        </header>

        <Affiliations />

        <Section id="education" title="Education">
          <Record entries={education} />
        </Section>

        <Section id="communication" title="Work experience">
          <Record entries={communication} />
        </Section>

        <Section id="portfolio" title="Creative portfolio">
          <CreativePortfolio />
        </Section>

        <Section id="awards" title="Honours">
          <Record entries={awards} />
        </Section>

        <Section id="leadership" title="Leadership and service">
          <Record entries={leadership} />
        </Section>

        <Section id="media" title="Press and profiles">
          <ul className="space-y-6">
            {press.map((item) => (
              <li key={item.href} className="row">
                <p className="meta">{item.date}</p>
                <div>
                  <ExternalAnchor href={item.href} className="link">{item.title}</ExternalAnchor>
                  <p className="text-sm text-muted">{item.publication}</p>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="looking-ahead" title="Looking ahead">
          <p className="max-w-[68ch]">{lookingAhead}</p>
        </Section>
      </main>

      <footer className="border-t lg:col-start-2 border-charcoal/20 py-8 text-sm text-muted" suppressHydrationWarning>
        © {new Date().getFullYear()} {site.name}
      </footer>
    </div>
  )
}
