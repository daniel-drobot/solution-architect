import { project } from '../registry/project'
import { SpecimenTable } from './SpecimenTable'

const { typography, fontFamilies } = project.tokens

export function TypeSpecimen({ platformId }: { platformId: string }) {
  return (
    <SpecimenTable>
      {Object.entries(typography[platformId] ?? {}).map(([name, style]) => (
        <div key={name} className="grid grid-cols-[88px_1fr_auto] items-baseline gap-4">
          <span className="font-semibold">{name}</span>
          <span
            style={{
              fontFamily: fontFamilies[style.family],
              fontSize: style.size,
              lineHeight: `${style.line}px`,
              fontWeight: style.weight,
            }}
          >
            {style.usage}
          </span>
          <span className="text-studio-muted">
            {style.size}/{style.line}, weight {style.weight}
          </span>
        </div>
      ))}
    </SpecimenTable>
  )
}
