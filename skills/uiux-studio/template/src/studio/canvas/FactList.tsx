import type { Fact } from './useFrameFacts'

export function FactList({ facts }: { facts: Fact[] }) {
  return (
    <dl className="grid gap-1.5 border-t border-studio-line px-1 pt-3">
      {facts.map(({ name, value }) => (
        <div key={name} className="flex justify-between gap-4">
          <dt className="shrink-0 text-studio-muted">{name}</dt>
          <dd dir="auto" className="min-w-0 truncate font-medium" title={value}>
            {value}
          </dd>
        </div>
      ))}
    </dl>
  )
}
