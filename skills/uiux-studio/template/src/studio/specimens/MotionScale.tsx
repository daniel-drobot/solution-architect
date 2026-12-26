import { project } from '../registry/project'
import { MotionCurve } from './MotionCurve'
import { parseMotionToken } from './motionToken'

export function MotionScale() {
  return (
    <div className="flex flex-wrap gap-3">
      {Object.entries(project.tokens.motion).map(([name, value]) => {
        const token = parseMotionToken(value)
        if (token) return <MotionCurve key={name} name={name} value={value} token={token} />
        return (
          <div key={name} className="grid w-60 content-start gap-0.5 p-4">
            <span className="font-semibold">{name}</span>
            <span className="text-xs text-studio-muted">{value}</span>
          </div>
        )
      })}
    </div>
  )
}
