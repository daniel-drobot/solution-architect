import type { ReactNode } from 'react'

export function StoryContent({ render }: { render: () => ReactNode }) {
  return render()
}
