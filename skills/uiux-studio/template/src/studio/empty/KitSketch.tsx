import { Sketch } from './Sketch'

const guides = [
  'M0 40H400',
  'M0 84H400',
  'M0 116H400',
  'M0 180H400',
  'M50 0V220',
  'M190 0V220',
  'M230 0V220',
  'M350 0V220',
]

export function KitSketch() {
  return (
    <Sketch
      guides={guides}
      fills={
        <>
          <rect x="50" y="40" width="140" height="44" rx="12" />
          <circle cx="331" cy="62" r="13" />
        </>
      }
    >
      <rect x="230" y="40" width="68" height="44" rx="12" />
      <path d="M250 62H278" />
      <rect x="312" y="43" width="38" height="38" rx="19" />
      <rect x="50" y="116" width="140" height="64" rx="12" />
      <path d="M66 138H118" />
      <path d="M66 158H160" />
      <rect x="230" y="116" width="120" height="64" rx="12" />
      <circle cx="256" cy="148" r="12" />
      <path d="M280 142H330" />
      <path d="M280 155H312" />
    </Sketch>
  )
}
