export interface TooltipProps {
  label: string
  shortcut?: string
  side?: 'top' | 'bottom'
  align?: 'start' | 'center' | 'end'
}

const sides = { top: 'bottom-full mb-2', bottom: 'top-full mt-2' }
const alignments = { start: 'left-0', center: 'left-1/2 -translate-x-1/2', end: 'right-0' }

export function Tooltip({ label, shortcut, side = 'bottom', align = 'center' }: TooltipProps) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none invisible absolute z-50 flex items-center gap-2 rounded-lg bg-studio-ink px-2.5 py-1.5 text-xs font-medium whitespace-nowrap text-studio-on-ink opacity-0 transition-[opacity,visibility] duration-100 group-hover/tip:visible group-hover/tip:opacity-100 group-hover/tip:delay-400 group-focus-visible/tip:visible group-focus-visible/tip:opacity-100 ${sides[side]} ${alignments[align]}`}
    >
      {label}
      {shortcut && <kbd className="font-studio opacity-65">{shortcut}</kbd>}
    </span>
  )
}
