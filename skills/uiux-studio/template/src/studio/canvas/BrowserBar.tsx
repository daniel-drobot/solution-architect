import { Minimize2 } from 'lucide-react'
import { IconButton } from '../ui/IconButton'

export const BROWSER_BAR_HEIGHT = 40

export interface BrowserBarProps {
  title: string
  size: string
  maximized: boolean
  onRestore: () => void
}

export function BrowserBar({ title, size, maximized, onRestore }: BrowserBarProps) {
  return (
    <div
      className="relative z-30 grid grid-cols-[1fr_auto_1fr] items-center border-b border-studio-line bg-studio-chrome pr-1 pl-4"
      style={{ height: BROWSER_BAR_HEIGHT }}
    >
      <span aria-hidden className="flex gap-2">
        {['close', 'minimize', 'zoom'].map((control) => (
          <span key={control} className="size-2.5 rounded-full bg-studio-line-strong/60" />
        ))}
      </span>
      <span className="rounded-md bg-studio-hover px-10 py-1 text-xs text-studio-muted">
        {title}
      </span>
      {maximized && (
        <span className="flex items-center gap-2 justify-self-end text-xs text-studio-muted">
          {size}
          <IconButton
            icon={Minimize2}
            label="Back to canvas"
            shortcut="Esc"
            align="end"
            onClick={onRestore}
          />
        </span>
      )}
    </div>
  )
}
