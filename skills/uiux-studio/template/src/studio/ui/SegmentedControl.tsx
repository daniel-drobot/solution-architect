import type { LucideIcon } from 'lucide-react'
import { useId } from 'react'
import { ActivePill } from './ActivePill'

export interface SegmentedControlProps {
  label: string
  value: string
  options: { value: string; label: string; icon: LucideIcon }[]
  onChange: (value: string) => void
}

export function SegmentedControl({ label, value, options, onChange }: SegmentedControlProps) {
  const group = useId()
  return (
    <div role="group" aria-label={label} className="flex rounded-[10px] bg-studio-hover p-0.5">
      {options.map(({ value: option, label: text, icon: Glyph }) => (
        <button
          key={option}
          type="button"
          aria-pressed={option === value}
          className="relative h-7 min-w-0 flex-1 rounded-lg px-2 font-medium text-studio-muted transition-colors hover:text-studio-ink aria-pressed:text-studio-ink"
          onClick={() => onChange(option)}
        >
          {option === value && <ActivePill group={group} />}
          <span className="relative flex items-center justify-center gap-1.5">
            <Glyph size={14} strokeWidth={1.75} className="shrink-0" aria-hidden />
            <span className="truncate">{text}</span>
          </span>
        </button>
      ))}
    </div>
  )
}
