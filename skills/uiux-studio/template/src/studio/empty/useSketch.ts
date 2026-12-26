import type { RefObject } from 'react'
import { gsap, useGSAP, withFullMotion } from '../motion/gsap'

export function useSketch(scope: RefObject<HTMLDivElement | null>) {
  useGSAP(
    () =>
      withFullMotion(() => {
        gsap
          .timeline()
          .from('[data-pencil] > *', {
            drawSVG: '50% 50%',
            duration: 0.7,
            ease: 'power2.inOut',
            stagger: 0.04,
          })
          .from(
            '[data-ink] > *',
            { drawSVG: 0, duration: 0.8, ease: 'power2.inOut', stagger: 0.06 },
            '-=0.35',
          )
          .from('[data-fill] > *', { autoAlpha: 0, duration: 0.3, stagger: 0.05 }, '-=0.4')
          .from('[data-copy] > *', { autoAlpha: 0, y: 12, stagger: 0.06 }, 0.35)
      }),
    { scope },
  )
}
