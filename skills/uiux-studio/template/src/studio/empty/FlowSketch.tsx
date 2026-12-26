import { Sketch } from './Sketch'

const guides = [
  'M0 34H400',
  'M0 186H400',
  'M40 0V220',
  'M120 0V220',
  'M160 0V220',
  'M240 0V220',
  'M280 0V220',
  'M360 0V220',
]

export function FlowSketch() {
  return (
    <Sketch
      guides={guides}
      fills={
        <>
          <rect x="52" y="152" width="56" height="20" rx="6" />
          <path d="M150 105 160 110 150 115z" />
          <path d="M270 105 280 110 270 115z" />
        </>
      }
    >
      <rect x="40" y="34" width="80" height="152" rx="10" />
      <path d="M54 56H90" />
      <rect x="54" y="72" width="52" height="40" rx="5" />
      <path d="M121 110H149" />
      <rect x="160" y="34" width="80" height="152" rx="10" />
      <path d="M174 56H204" />
      <path d="M174 80H226" />
      <path d="M174 96H226" />
      <path d="M174 112H210" />
      <path d="M241 110H269" />
      <rect x="280" y="34" width="80" height="152" rx="10" />
      <circle cx="320" cy="94" r="17" />
      <path d="M312 94 318 100 329 88" />
      <path d="M302 130H338" />
    </Sketch>
  )
}
