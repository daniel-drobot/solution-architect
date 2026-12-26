import { useRef } from 'react'
import type { SectionId } from '../sdk'
import { CopyButton } from '../ui/CopyButton'
import { emptyContent } from './content'
import { useSketch } from './useSketch'

export function EmptySection({ section }: { section: SectionId }) {
  const root = useRef<HTMLDivElement>(null)
  const { Sketch, title, text, prompt } = emptyContent[section]
  useSketch(root)

  return (
    <div
      ref={root}
      className="grid h-full content-center justify-items-center gap-8 overflow-y-auto bg-[radial-gradient(var(--studio-dots)_1px,transparent_1px)] bg-size-[24px_24px] p-6"
    >
      <Sketch />
      <div data-copy className="grid max-w-md justify-items-center gap-3 text-center">
        <h2 className="text-[28px] leading-8 font-semibold tracking-tight font-stretch-[112%]">
          {title}
        </h2>
        <p className="text-sm leading-6 text-pretty text-studio-muted">{text}</p>
        <div className="mt-2">
          <CopyButton label="Copy prompt for agent" text={prompt} />
        </div>
      </div>
    </div>
  )
}
