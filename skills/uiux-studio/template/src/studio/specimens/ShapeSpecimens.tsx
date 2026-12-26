import { project } from '../registry/project'
import { useStudio } from '../store/store'

const { spacing, radius, elevation } = project.tokens

export function SpacingScale() {
  return (
    <div className="grid gap-2.5">
      {Object.entries(spacing).map(([name, value]) => (
        <div key={name} className="grid grid-cols-[72px_56px_1fr] items-center gap-4">
          <span className="font-semibold">space {name}</span>
          <span className="text-studio-muted">{value} px</span>
          <span
            className="h-5 border-x border-studio-mark bg-studio-mark-soft"
            style={{ width: value }}
          />
        </div>
      ))}
    </div>
  )
}

export function RadiusScale() {
  return (
    <div className="flex flex-wrap gap-6">
      {Object.entries(radius).map(([name, value]) => (
        <div key={name} className="grid gap-0.5">
          <span
            className="mb-1.5 h-24 w-30 bg-studio-hover inset-ring inset-ring-studio-line-strong"
            style={{ borderRadius: value }}
          />
          <span className="font-semibold">{name}</span>
          <span className="text-studio-muted">{value} px</span>
        </div>
      ))}
    </div>
  )
}

export function ElevationScale() {
  const theme = useStudio((state) => state.theme)
  return (
    <div className="flex flex-wrap gap-10 rounded-xl bg-studio-canvas p-8">
      {Object.entries(elevation[theme]).map(([name, value]) => (
        <span
          key={name}
          className="grid h-24 w-28 place-items-center rounded-xl bg-studio-panel font-semibold"
          style={{ boxShadow: value }}
        >
          {name}
        </span>
      ))}
    </div>
  )
}
