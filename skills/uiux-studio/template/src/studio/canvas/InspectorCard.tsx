import type { ReactNode } from 'react'

export interface InspectorCardProps {
  label: string
  title: string
  subtitle: ReactNode
  action: ReactNode
  children?: ReactNode
}

export function InspectorCard({ label, title, subtitle, action, children }: InspectorCardProps) {
  return (
    <section
      aria-label={label}
      className="grid w-68 grid-cols-1 gap-3 rounded-2xl bg-studio-panel p-3 text-ui text-studio-ink shadow-studio-float"
    >
      <header className="flex items-start gap-2 pl-1">
        <div className="grid min-w-0 flex-1 gap-0.5 pt-1">
          <h2 className="truncate text-sm font-semibold">{title}</h2>
          <p className="text-xs wrap-break-word text-studio-muted">{subtitle}</p>
        </div>
        {action}
      </header>
      {children}
    </section>
  )
}
