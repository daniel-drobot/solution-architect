import type { LucideIcon } from 'lucide-react'
import { useId } from 'react'
import { ActivePill } from './ActivePill'
import { Tooltip } from './Tooltip'

export interface SegmentedOption<Value extends string> {
  value: Value
  label: string
  icon: LucideIcon
  hint?: string
  shortcut?: string
}

export interface SegmentedControlProps<Value extends string> {
  label: string
  value: Value
  options: readonly SegmentedOption<Value>[]
  onChange: (value: Value) => void
}

export function SegmentedControl<Value extends string>({
  label,
  value,
  options,
  onChange,
}: SegmentedControlProps<Value>) {
  const group = useId()
  return (
    <div
      role="group"
      aria-label={label}
      className="grid auto-cols-fr grid-flow-col rounded-[10px] bg-studio-hover p-0.5"
    >
      {options.map(({ value: option, label: text, icon: Glyph, hint, shortcut }) => (
        <button
          key={option}
          type="button"
          aria-pressed={option === value}
          className="group/tip relative h-7 min-w-0 rounded-lg px-2 font-medium text-studio-muted transition-colors hover:text-studio-ink aria-pressed:text-studio-ink"
          onClick={() => onChange(option)}
        >
          {option === value && <ActivePill group={group} />}
          <span className="relative flex items-center justify-center gap-1.5">
            <Glyph size={14} strokeWidth={1.75} className="shrink-0" aria-hidden />
            <span className="truncate">{text}</span>
          </span>
          {hint && <Tooltip label={hint} shortcut={shortcut} side="top" />}
        </button>
      ))}
    </div>
  )
}
