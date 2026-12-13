import { creativePortfolio } from '../content'
import ExternalAnchor from './ExternalAnchor'

/** Creative portfolio section with embedded short-form videos, channels, tools, and contact. */
export default function CreativePortfolio() {
  return (
    <div className="space-y-10">
      <p className="max-w-[68ch]">{creativePortfolio.intro}</p>

      <div>
        <h3 className="label mb-5 text-plum">Featured videos</h3>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {creativePortfolio.videos.map((video) => (
            <figure key={video.id} className="flex flex-col">
              <div className="aspect-[9/16] w-full overflow-hidden border border-charcoal/20 bg-white">
                <iframe
                  src={video.embedUrl}
                  title={video.title}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>
              <figcaption className="mt-2 flex items-center justify-between text-xs text-muted">
                <span>{video.platform}</span>
                <ExternalAnchor href={video.url} className="link">
                  Open original
                </ExternalAnchor>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <div>
        <h3 className="label mb-5 text-plum">Channels I’ve helped run</h3>
        <ul className="space-y-5">
          {creativePortfolio.channels.map((channel) => (
            <li key={channel.name} className="row">
              <p className="meta">{channel.dates}</p>
              <div>
                <ExternalAnchor href={channel.url} className="link font-medium">
                  {channel.name}
                </ExternalAnchor>
                <span className="text-sm text-muted"> ({channel.platforms})</span>
                <p className="text-charcoal">{channel.role}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="row">
        <h3 className="meta font-medium text-plum md:pt-0">Tools &amp; skills</h3>
        <p className="text-charcoal">{creativePortfolio.tools.join(' · ')}</p>
      </div>
    </div>
  )
}
