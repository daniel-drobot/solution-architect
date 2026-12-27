import { ChevronRight } from 'lucide-react'

export interface ComponentTrailProps {
  frameTitle: string
  names: string[]
  depth: number
  onSelect: (depth: number | undefined) => void
}

const stepClass =
  'rounded-md px-1 py-0.5 text-studio-muted hover:bg-studio-hover hover:text-studio-ink aria-[current=true]:font-semibold aria-[current=true]:text-studio-ink'

export function ComponentTrail({ frameTitle, names, depth, onSelect }: ComponentTrailProps) {
  return (
    <nav aria-label="Component position">
      <ol className="flex flex-wrap items-center text-xs">
        <li>
          <button type="button" className={stepClass} onClick={() => onSelect(undefined)}>
            {frameTitle}
          </button>
        </li>
        {names.map((name, index) => (
          <li key={names.slice(0, index + 1).join('/')} className="flex items-center">
            <ChevronRight size={12} aria-hidden className="text-studio-muted" />
            <button
              type="button"
              aria-current={index === depth}
              className={stepClass}
              onClick={() => onSelect(index)}
            >
              {name}
            </button>
          </li>
        ))}
      </ol>
    </nav>
  )
}
