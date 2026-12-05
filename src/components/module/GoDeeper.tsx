import type { LinkItem } from '../../content/types'
import { Icon } from '../ui/Icon'
import { SectionHeading } from './SectionHeading'

interface GoDeeperProps {
  links: LinkItem[]
}

export function GoDeeper({ links }: GoDeeperProps) {
  if (links.length === 0) return null
  return (
    <section id="go-deeper" className="scroll-mt-24">
      <SectionHeading>Go deeper</SectionHeading>
      <ul className="border-b border-line">
        {links.map((link) => (
          <li key={link.url}>
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-baseline justify-between gap-4 border-t border-line py-3 hover:text-accent-text"
            >
              <span>
                {link.label}
                <span className="sr-only"> (opens Microsoft Learn in a new tab)</span>
              </span>
              <Icon name="external" className="size-4 translate-y-0.5 text-muted" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
