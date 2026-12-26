import type { RefObject } from 'react'
import { gsap, useGSAP, withFullMotion } from '../motion/gsap'

export function useCanvasEntrance(stage: RefObject<HTMLDivElement | null>, ready: boolean) {
  useGSAP(
    () => {
      if (!ready) return
      withFullMotion(() => {
        const select = gsap.utils.selector(stage)
        const paths = select('[data-flow-path]')
        const labels = select('[data-flow-label]')
        const timeline = gsap.timeline()
        timeline.from(select('[data-frame]'), {
          autoAlpha: 0,
          y: 32,
          scale: 0.985,
          stagger: { amount: 0.3 },
          clearProps: 'transform,opacity,visibility',
        })
        if (paths.length === 0) return
        timeline
          .from(
            paths,
            {
              drawSVG: 0,
              duration: 0.6,
              ease: 'power2.inOut',
              stagger: 0.1,
              clearProps: 'strokeDasharray,strokeDashoffset',
            },
            '-=0.25',
          )
          .from(labels, { autoAlpha: 0, duration: 0.2, stagger: 0.05 }, '-=0.35')
      })
    },
    { dependencies: [ready], scope: stage },
  )
}
