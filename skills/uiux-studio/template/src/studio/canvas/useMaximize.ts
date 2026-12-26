import { useReducedMotion } from 'motion/react'
import { useRef, useState, type SyntheticEvent } from 'react'
import { flushSync } from 'react-dom'

const FULL_SIZE = 'translate(0px, 0px) scale(1)'

function placeOver({ left, top, width }: DOMRect) {
  return `translate(${left}px, ${top}px) scale(${width / window.innerWidth})`
}

export function useMaximize() {
  const slot = useRef<HTMLElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const [maximized, setMaximized] = useState(false)
  const reducedMotion = useReducedMotion()

  const play = (element: HTMLDialogElement, from: string, to: string) =>
    element.animate(
      { transform: [from, to] },
      { duration: reducedMotion ? 0 : 320, easing: 'cubic-bezier(0.32, 0.72, 0, 1)', fill: 'both' },
    )

  const maximize = async () => {
    if (!slot.current || !dialog.current || dialog.current.open) return
    flushSync(() => setMaximized(true))
    dialog.current.showModal()
    const opening = play(dialog.current, placeOver(slot.current.getBoundingClientRect()), FULL_SIZE)
    await opening.finished
    opening.cancel()
  }

  const restore = async () => {
    const element = dialog.current
    if (!slot.current || !element?.open) return
    const closing = play(element, FULL_SIZE, placeOver(slot.current.getBoundingClientRect()))
    await closing.finished
    element.close()
    closing.cancel()
  }

  const dialogProps = {
    ref: dialog,
    onCancel: (event: SyntheticEvent<HTMLDialogElement>) => {
      if (event.target !== event.currentTarget) return
      event.preventDefault()
      void restore()
    },
    onClose: (event: SyntheticEvent<HTMLDialogElement>) => {
      if (event.target === event.currentTarget) setMaximized(false)
    },
  }

  return { slot, dialogProps, maximized, maximize, restore }
}
