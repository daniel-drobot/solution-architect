import { motion } from 'motion/react'
import { hasPlatforms, type StudioEntry } from '../registry/entries'
import { project } from '../registry/project'
import type { SectionId } from '../sdk'
import { platformIcon } from '../ui/platformIcon'
import { SegmentedControl } from '../ui/SegmentedControl'
import { CanvasLink } from './CanvasLink'

export interface SideNavProps {
  section: SectionId
  entries: StudioEntry[]
  platformId: string
  onPlatformChange: (platformId: string) => void
}

const SIDEBAR_WIDTH = 232

const platformOptions = project.platforms.map((platform) => ({
  value: platform.id,
  label: platform.label,
  icon: platformIcon(platform),
}))

export function SideNav({ section, entries, platformId, onPlatformChange }: SideNavProps) {
  const groups = Map.groupBy(entries, ({ group }) => group)
  return (
    <motion.aside
      initial={{ width: 0, opacity: 0 }}
      animate={{ width: SIDEBAR_WIDTH, opacity: 1 }}
      exit={{ width: 0, opacity: 0 }}
      className="shrink-0 overflow-hidden"
    >
      <motion.div
        layoutScroll
        className="flex h-full flex-col gap-5 overflow-y-auto px-2 pt-1.5 pb-4"
        style={{ width: SIDEBAR_WIDTH }}
      >
        {hasPlatforms(section) && (
          <SegmentedControl
            label="Platform"
            value={platformId}
            options={platformOptions}
            onChange={onPlatformChange}
          />
        )}
        <motion.nav
          key={`${section}-${platformId}`}
          aria-label="Canvases"
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col gap-5"
        >
          {[...groups].map(([group, items]) => (
            <section key={group}>
              <h2 className="px-2.5 pb-1.5 text-xs font-semibold text-studio-ink">{group}</h2>
              <ul className="grid gap-px">
                {items.map((entry) => (
                  <li key={entry.id}>
                    <CanvasLink entry={entry} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
          {entries.length === 0 && (
            <p className="px-2.5 text-studio-muted">Canvases are listed here once you add one.</p>
          )}
        </motion.nav>
      </motion.div>
    </motion.aside>
  )
}
