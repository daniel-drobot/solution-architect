import { useLayoutEffect, useRef, useState } from 'react'
import type { ComponentInstance } from './componentTree'

interface Box {
  left: number
  top: number
  width: number
  height: number
}

function measure(frame: HTMLElement, elements: Element[]): Box {
  const origin = frame.getBoundingClientRect()
  const zoom = origin.width / frame.offsetWidth
  const boxes = elements.map((element) => element.getBoundingClientRect())
  const left = Math.min(...boxes.map((box) => box.left))
  const top = Math.min(...boxes.map((box) => box.top))
  return {
    left: (left - origin.left) / zoom,
    top: (top - origin.top) / zoom,
    width: (Math.max(...boxes.map((box) => box.right)) - left) / zoom,
    height: (Math.max(...boxes.map((box) => box.bottom)) - top) / zoom,
  }
}

const isSameBox = (first: Box | undefined, second: Box) =>
  first !== undefined &&
  (Object.keys(second) as (keyof Box)[]).every((side) => Math.abs(first[side] - second[side]) < 0.1)

export interface ComponentOutlineProps {
  instance: ComponentInstance
  tone: 'selected' | 'hovered'
}

export function ComponentOutline({ instance, tone }: ComponentOutlineProps) {
  const outline = useRef<HTMLDivElement>(null)
  const [box, setBox] = useState<Box>()
  const { elements, source } = instance

  useLayoutEffect(() => {
    const frame = outline.current?.parentElement
    if (!frame || elements.length === 0) return
    const update = () => {
      const next = measure(frame, elements)
      setBox((current) => (isSameBox(current, next) ? current : next))
    }
    update()
    const observer = new ResizeObserver(update)
    for (const element of [frame, ...elements]) observer.observe(element)
    return () => observer.disconnect()
  })

  return (
    <div
      ref={outline}
      aria-hidden
      data-tone={tone}
      className="group/outline pointer-events-none absolute z-10 rounded-[2px] shadow-[0_0_0_calc(1.5px*var(--studio-label-scale))_var(--studio-mark)] data-[tone=hovered]:shadow-[0_0_0_calc(1px*var(--studio-label-scale))_var(--studio-mark)]"
      style={box}
    >
      <span className="absolute bottom-full left-0 origin-bottom-left scale-(--studio-label-scale)">
        <span className="mb-1 block rounded-md bg-studio-mark px-1.5 py-0.5 text-xs font-semibold whitespace-nowrap text-studio-on-mark group-data-[tone=hovered]/outline:bg-studio-panel group-data-[tone=hovered]/outline:text-studio-mark group-data-[tone=hovered]/outline:shadow-studio-float">
          {source.name}
        </span>
      </span>
    </div>
  )
}
