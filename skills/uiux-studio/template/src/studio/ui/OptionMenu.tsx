import { Check, ChevronDown, type LucideIcon } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { popover } from '../motion/transitions'

export interface MenuOption {
  value: string
  label: string
  detail?: string
  leading?: ReactNode
}

export interface OptionMenuProps {
  label: string
  icon: LucideIcon
  value: string
  options: MenuOption[]
  onChange: (value: string) => void
}

export function OptionMenu({ label, icon: Glyph, value, options, onChange }: OptionMenuProps) {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const menu = useRef<HTMLDivElement>(null)
  const menuId = useId()
  const current = options.find((option) => option.value === value)

  useEffect(() => {
    if (!open) return
    menu.current?.querySelector<HTMLElement>('[aria-checked="true"]')?.focus()
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown, true)
    return () => document.removeEventListener('pointerdown', onPointerDown, true)
  }, [open])

  const close = () => {
    setOpen(false)
    trigger.current?.focus()
  }

  const onMenuKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const items = [...event.currentTarget.querySelectorAll<HTMLElement>('[role="menuitemradio"]')]
    const index = items.findIndex((item) => item === document.activeElement)
    const targets: Record<string, number> = {
      ArrowDown: (index + 1) % items.length,
      ArrowUp: (index - 1 + items.length) % items.length,
      Home: 0,
      End: items.length - 1,
    }
    const target = targets[event.key]
    if (target !== undefined) {
      event.preventDefault()
      items[target]?.focus()
    } else if (event.key === 'Escape') {
      close()
    } else if (event.key === 'Tab') {
      setOpen(false)
    }
  }

  return (
    <div ref={root} className="relative">
      <button
        ref={trigger}
        type="button"
        aria-label={`${label}: ${current?.label ?? value}`}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        className="flex h-8 items-center gap-1.5 rounded-lg px-2 font-medium text-studio-ink transition-colors hover:bg-studio-hover aria-expanded:bg-studio-hover"
        onClick={() => setOpen((isOpen) => !isOpen)}
      >
        <Glyph size={16} strokeWidth={1.75} className="text-studio-muted" aria-hidden />
        <span className="hidden max-w-36 truncate @min-[1080px]/topnav:inline">
          {current?.label}
        </span>
        <ChevronDown
          size={14}
          className={`text-studio-muted transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          aria-hidden
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            ref={menu}
            id={menuId}
            role="menu"
            tabIndex={-1}
            aria-label={label}
            {...popover}
            className="absolute top-full right-0 z-50 mt-1.5 min-w-52 origin-top-right rounded-xl bg-studio-panel p-1 shadow-studio-float"
            onKeyDown={onMenuKeyDown}
          >
            {options.map((option) => (
              <button
                key={option.value}
                type="button"
                role="menuitemradio"
                aria-checked={option.value === value}
                className="flex w-full items-center gap-3 rounded-lg px-2 py-1.5 text-left hover:bg-studio-hover focus-visible:bg-studio-hover focus-visible:outline-none"
                onClick={() => {
                  onChange(option.value)
                  close()
                }}
              >
                {option.leading}
                <span className="flex-1 font-medium whitespace-nowrap">{option.label}</span>
                {option.detail && (
                  <span className="whitespace-nowrap text-studio-muted">{option.detail}</span>
                )}
                <Check
                  size={14}
                  strokeWidth={2.25}
                  className={`text-studio-mark ${option.value === value ? '' : 'invisible'}`}
                  aria-hidden
                />
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
