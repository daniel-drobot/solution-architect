import type { NodeProps } from '@xyflow/react'
import type { RowNode } from './nodes'

export function RowHeading({ data }: NodeProps<RowNode>) {
  return (
    <div className="w-max origin-bottom-left scale-(--studio-label-scale) pb-11 text-studio-ink">
      <h2 className="text-lg leading-6 font-semibold tracking-tight font-stretch-[108%]">
        {data.title}
      </h2>
      {data.note && <p className="mt-0.5 text-ui text-studio-muted">{data.note}</p>}
    </div>
  )
}
