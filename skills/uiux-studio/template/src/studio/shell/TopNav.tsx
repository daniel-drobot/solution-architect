import { PanelLeft } from 'lucide-react'
import type { ReactNode } from 'react'
import { project } from '../registry/project'
import type { SectionId } from '../sdk'
import { useStudio, useStudioDispatch } from '../store/store'
import { studioActions } from '../store/studioSlice'
import { IconButton } from '../ui/IconButton'
import { BrandMark } from './BrandMark'
import { SectionNav } from './SectionNav'

export interface TopNavProps {
  section: SectionId
  platformId: string
  children: ReactNode
}

export function TopNav({ section, platformId, children }: TopNavProps) {
  const dispatch = useStudioDispatch()
  const sidebarOpen = useStudio((state) => state.sidebarOpen)
  return (
    <header className="@container/topnav relative z-20 shrink-0">
      <div className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 px-2 py-2 @min-[820px]/topnav:grid-cols-[1fr_auto_1fr]">
        <div className="flex min-w-0 items-center gap-2 pl-1.5">
          <BrandMark />
          <h1 className="truncate text-sm font-semibold font-stretch-[108%]">{project.name}</h1>
          <IconButton
            label={sidebarOpen ? 'Hide canvases' : 'Show canvases'}
            icon={PanelLeft}
            pressed={sidebarOpen}
            onClick={() => dispatch(studioActions.sidebarToggled())}
          />
        </div>
        <div className="order-last col-span-full overflow-x-auto p-0.5 @min-[820px]/topnav:order-none @min-[820px]/topnav:col-span-1">
          <SectionNav current={section} platformId={platformId} />
        </div>
        <div className="justify-self-end">{children}</div>
      </div>
    </header>
  )
}
