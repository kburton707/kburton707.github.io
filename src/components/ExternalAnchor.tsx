import type { AnchorHTMLAttributes } from 'react'

/** External link: opens in a new tab and says so to assistive technology. */
export default function ExternalAnchor({ children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a {...props} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}
