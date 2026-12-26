import { Sketch } from './Sketch'

const guides = ['M0 14H400', 'M0 206H400', 'M0 158H400', 'M150 0V220', 'M250 0V220', 'M200 0V220']

export function PrototypeSketch() {
  return (
    <Sketch guides={guides} fills={<rect x="164" y="144" width="72" height="28" rx="9" />}>
      <rect x="150" y="14" width="100" height="192" rx="18" />
      <path d="M188 26H212" />
      <path d="M164 50H206" />
      <rect x="164" y="64" width="72" height="58" rx="8" />
      <path d="M186 196H214" />
      <path d="M222 160 222 190 230 183 235 194 240 192 235 181 245 180Z" />
      <path d="M264 140A26 26 0 0 1 270 158" />
      <path d="M277 130A42 42 0 0 1 286 158" />
    </Sketch>
  )
}
