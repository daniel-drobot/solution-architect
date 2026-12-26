import { TriangleAlert } from 'lucide-react'
import { Component, type ReactNode } from 'react'

interface ErrorBoundaryProps {
  label: string
  children: ReactNode
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, { error: Error | null }> {
  override state: { error: Error | null } = { error: null }

  static getDerivedStateFromError(error: Error) {
    return { error }
  }

  override render() {
    if (!this.state.error) return this.props.children
    return (
      <div
        role="alert"
        className="m-6 flex max-w-lg gap-3 rounded-xl bg-studio-panel p-4 text-ui text-studio-ink shadow-studio-float"
      >
        <TriangleAlert size={16} className="mt-px shrink-0 text-studio-danger" aria-hidden />
        <div className="grid min-w-0 gap-1 wrap-anywhere">
          <strong className="font-semibold">{this.props.label} could not be shown</strong>
          <span className="text-studio-muted">{this.state.error.message}</span>
        </div>
      </div>
    )
  }
}
