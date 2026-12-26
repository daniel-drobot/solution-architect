import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { CustomEase } from 'gsap/CustomEase'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'

gsap.registerPlugin(useGSAP, CustomEase, DrawSVGPlugin)
gsap.defaults({ ease: 'power3.out', duration: 0.5 })

const FULL_MOTION = '(prefers-reduced-motion: no-preference)'

export function withFullMotion(animate: () => void) {
  gsap.matchMedia().add(FULL_MOTION, animate)
}

export { CustomEase, gsap, useGSAP }
