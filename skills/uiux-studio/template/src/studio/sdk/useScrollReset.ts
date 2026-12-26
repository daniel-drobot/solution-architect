import { useLayoutEffect, useRef } from 'react'

export function useScrollReset() {
  const ref = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const scroller = ref.current?.closest('[data-preview-scroller]')
    if (scroller) scroller.scrollTop = 0
  }, [])
  return ref
}
