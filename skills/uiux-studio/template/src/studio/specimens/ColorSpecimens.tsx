import { Check, X } from 'lucide-react'
import { project } from '../registry/project'
import { useStudio } from '../store/store'
import { contrastRatio } from './contrast'

const MINIMUM_CONTRAST = 4.5
const { palette, colors, contrastPairs } = project.tokens

export function ColorRoles() {
  const theme = useStudio((state) => state.theme)
  return (
    <div className="grid grid-cols-6 gap-x-3 gap-y-5">
      {Object.entries(colors[theme]).map(([name, value]) => (
        <div key={name} className="grid min-w-0 gap-0.5">
          <span
            className="mb-1.5 h-20 rounded-xl ring-1 ring-studio-line ring-inset"
            style={{ background: value }}
          />
          <span className="truncate font-semibold">{name}</span>
          <span className="truncate text-xs text-studio-muted">{value}</span>
        </div>
      ))}
    </div>
  )
}

export function ColorPalette() {
  return (
    <div className="grid gap-6">
      {Object.entries(palette).map(([family, shades]) => (
        <div key={family} className="grid gap-2">
          <span className="font-semibold">{family}</span>
          <div className="flex">
            {Object.entries(shades).map(([shade, value]) => (
              <div key={shade} className="group/shade grid min-w-0 flex-1 gap-0.5">
                <span
                  className="mb-1.5 h-16 inset-ring inset-ring-studio-line group-first/shade:rounded-l-xl group-last/shade:rounded-r-xl"
                  style={{ background: value }}
                />
                <span className="font-medium">{shade}</span>
                <span className="text-xs text-studio-muted">{value}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

export function ColorContrast() {
  const theme = useStudio((state) => state.theme)
  return (
    <div className="grid grid-cols-2 gap-3">
      {contrastPairs.map(({ label, foreground, background }) => {
        const color = colors[theme][foreground]
        const surface = colors[theme][background]
        if (!color || !surface) return null
        const ratio = contrastRatio(color, surface)
        const passes = ratio >= MINIMUM_CONTRAST
        const Verdict = passes ? Check : X
        return (
          <div
            key={label}
            className="grid gap-4 rounded-xl p-4 inset-ring inset-ring-studio-line"
            style={{ color, background: surface }}
          >
            <span className="text-4xl leading-none font-semibold">Aa</span>
            <span className="grid gap-0.5">
              <span className="font-semibold">{label}</span>
              <span className="flex items-center gap-1">
                <Verdict size={14} aria-hidden />
                {ratio.toFixed(1)}:1 {passes ? 'passes AA' : 'fails AA'}
              </span>
            </span>
          </div>
        )
      })}
    </div>
  )
}
