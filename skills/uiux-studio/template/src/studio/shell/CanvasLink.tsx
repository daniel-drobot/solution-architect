import { NavLink } from 'react-router'
import type { StudioEntry } from '../registry/entries'
import { ActivePill } from '../ui/ActivePill'

const frameCount = (entry: StudioEntry) =>
  entry.kind === 'canvas'
    ? entry.canvas.rows.reduce((count, { items }) => count + items.length, 0)
    : entry.prototype.devices.length

export function CanvasLink({ entry }: { entry: StudioEntry }) {
  const count = frameCount(entry)
  return (
    <NavLink
      to={`/${entry.section}/${entry.id}`}
      className="group/link relative flex h-8 items-center rounded-lg px-2.5 text-studio-muted transition-colors hover:text-studio-ink aria-[current=page]:font-medium aria-[current=page]:text-studio-ink"
    >
      {({ isActive }) => (
        <>
          {isActive && <ActivePill group={`canvas-${entry.section}`} />}
          <span className="relative min-w-0 flex-1 truncate">{entry.title}</span>
          <span
            className="relative text-xs text-studio-muted"
            aria-label={`${count} ${count === 1 ? 'frame' : 'frames'}`}
          >
            {count}
          </span>
        </>
      )}
    </NavLink>
  )
}
