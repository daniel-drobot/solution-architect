import { EdgeLabelRenderer, getSmoothStepPath, type EdgeProps } from '@xyflow/react'

export function FlowEdge(props: EdgeProps) {
  const [path, x, y] = getSmoothStepPath({ ...props, borderRadius: 24 })
  return (
    <>
      <path
        data-flow-path
        d={path}
        fill="none"
        strokeLinecap="round"
        className="stroke-studio-mark"
        style={{ strokeWidth: 'calc(1.5px * var(--studio-label-scale))' }}
      />
      <EdgeLabelRenderer>
        <span
          data-flow-label
          className="absolute z-1001"
          style={{
            transform: `translate(-100%, -50%) translate(${props.targetX}px, ${props.targetY}px)`,
          }}
        >
          <svg
            width="9"
            height="10"
            viewBox="0 0 9 10"
            aria-hidden
            className="origin-right scale-(--studio-label-scale) fill-studio-mark"
          >
            <path d="M0 0 9 5 0 10z" />
          </svg>
        </span>
        <span
          data-flow-label
          className="absolute z-1001"
          style={{ transform: `translate(-50%, -50%) translate(${x}px, ${y}px)` }}
        >
          <span className="block max-w-24 scale-(--studio-label-scale) rounded-lg bg-studio-mark px-2 py-1 text-center text-xs font-medium text-balance text-studio-on-mark">
            {props.label}
          </span>
        </span>
      </EdgeLabelRenderer>
    </>
  )
}
