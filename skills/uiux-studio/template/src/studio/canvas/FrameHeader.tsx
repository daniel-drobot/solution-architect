import type { ReactNode } from 'react'

export interface FrameHeaderProps {
  title: string
  detail?: string
  raised?: boolean
  children?: ReactNode
}

export function FrameHeader({ title, detail, raised = false, children }: FrameHeaderProps) {
  return (
    <header
      className={`frame-handle absolute bottom-full left-0 flex max-w-[calc((100%+120px)/var(--studio-label-scale))] origin-bottom-left scale-(--studio-label-scale) cursor-grab gap-2 text-ui whitespace-nowrap transition-[padding] duration-150 group-data-[selected=true]/frame:pl-2 ${raised ? 'pb-5' : 'pb-2'}`}
    >
      <span
        title={title}
        className="truncate font-semibold text-studio-ink group-data-[selected=true]/frame:text-studio-mark"
      >
        {title}
      </span>
      {detail && <span className="min-w-0 shrink-999 truncate text-studio-muted">{detail}</span>}
      {children}
    </header>
  )
}
