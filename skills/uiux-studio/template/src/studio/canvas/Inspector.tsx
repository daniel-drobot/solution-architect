import { useReactFlow } from '@xyflow/react'
import { Focus } from 'lucide-react'
import { motion } from 'motion/react'
import { useLocation } from 'react-router'
import { usePreviewEnvironment } from '../preview/usePreviewEnvironment'
import { isFoundation, sourcePath } from '../registry/stories'
import { CopyButton } from '../ui/CopyButton'
import { IconButton } from '../ui/IconButton'
import { FilePath } from './FilePath'
import type { FrameNode } from './nodes'
import { fitOptions } from './viewport'

export function Inspector({ node }: { node: FrameNode }) {
  const { fitView } = useReactFlow()
  const { pathname } = useLocation()
  const { platform, resolution, theme, locale } = usePreviewEnvironment(node.data.platform)
  const { ref, story, state } = node.data
  const foundation = isFoundation(ref)
  const size = `${resolution.width} × ${resolution.height}`
  const path = sourcePath(ref)

  const facts = [
    { name: 'State', value: state },
    { name: 'Platform', value: platform.label },
    { name: 'Resolution', value: size },
    { name: 'Theme', value: theme === 'light' ? 'Light' : 'Dark' },
    { name: 'Language', value: locale.label },
  ].filter(({ value }) => value !== undefined)

  const reference = [
    `${story.title} (${story.kind})`,
    ...facts.map(({ name, value }) => `${name.toLowerCase()}: ${value}`),
    `canvas: ${pathname}`,
  ].join(', ')

  return (
    <motion.section
      aria-label="Selected frame"
      initial={{ opacity: 0, x: 12 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 12, transition: { duration: 0.12 } }}
      className="grid w-68 gap-3 rounded-2xl bg-studio-panel p-3 text-ui text-studio-ink shadow-studio-float"
    >
      <header className="flex items-start gap-2 pl-1">
        <div className="grid min-w-0 flex-1 gap-0.5 pt-1">
          <h2 className="truncate text-sm font-semibold">{story.title}</h2>
          <p className="text-xs wrap-break-word text-studio-muted">
            {foundation ? 'Built from project tokens' : <FilePath path={path} />}
          </p>
        </div>
        <IconButton
          label="Zoom to frame"
          align="end"
          icon={Focus}
          onClick={() =>
            void fitView({ nodes: [{ id: node.id }], ...fitOptions, maxZoom: 1, duration: 320 })
          }
        />
      </header>
      {!foundation && (
        <>
          <dl className="grid gap-1.5 border-t border-studio-line px-1 pt-3">
            {facts.map(({ name, value }) => (
              <div key={name} className="flex justify-between gap-4">
                <dt className="text-studio-muted">{name}</dt>
                <dd className="truncate font-medium">{value}</dd>
              </div>
            ))}
          </dl>
          <CopyButton
            key={`${node.id}-${reference}`}
            label="Copy reference for agent"
            text={`${path}: ${reference}`}
          />
        </>
      )}
    </motion.section>
  )
}
