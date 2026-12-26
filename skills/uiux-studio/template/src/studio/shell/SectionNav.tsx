import { Link } from 'react-router'
import { entriesFor, sections } from '../registry/entries'
import type { SectionId } from '../sdk'
import { ActivePill } from '../ui/ActivePill'

export interface SectionNavProps {
  current: SectionId
  platformId: string
}

export function SectionNav({ current, platformId }: SectionNavProps) {
  return (
    <nav aria-label="Studio sections" className="flex">
      {sections.map(({ id, label }) => {
        const first = entriesFor(id, platformId)[0]
        return (
          <Link
            key={id}
            to={first ? `/${id}/${first.id}` : `/${id}`}
            aria-current={id === current ? 'page' : undefined}
            className="relative flex h-8 items-center rounded-lg px-3 font-medium whitespace-nowrap text-studio-muted transition-colors hover:text-studio-ink aria-[current=page]:text-studio-ink"
          >
            {id === current && <ActivePill group="studio-section" />}
            <span className="relative">{label}</span>
          </Link>
        )
      })}
    </nav>
  )
}
