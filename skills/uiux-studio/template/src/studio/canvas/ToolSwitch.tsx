import { MousePointer2, Pointer } from 'lucide-react'
import { useEffect } from 'react'
import type { CanvasTool } from '../store/studioSlice'
import { SegmentedControl } from '../ui/SegmentedControl'
import { isShortcut } from './shortcuts'

const tools = [
  {
    value: 'select',
    label: 'Select',
    icon: MousePointer2,
    hint: 'Pick frames and components',
    shortcut: 'V',
  },
  {
    value: 'interact',
    label: 'Interact',
    icon: Pointer,
    hint: 'Click and type in the design',
    shortcut: 'I',
  },
] as const

export interface ToolSwitchProps {
  tool: CanvasTool
  onChange: (tool: CanvasTool) => void
}

export function ToolSwitch({ tool, onChange }: ToolSwitchProps) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const next = tools.find(({ shortcut }) => shortcut.toLowerCase() === event.key.toLowerCase())
      if (next && isShortcut(event)) onChange(next.value)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onChange])

  return <SegmentedControl label="Canvas tool" value={tool} options={tools} onChange={onChange} />
}
