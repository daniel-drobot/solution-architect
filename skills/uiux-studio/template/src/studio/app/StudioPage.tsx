import { AnimatePresence } from 'motion/react'
import { Suspense, useEffect } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router'
import { CanvasLoading } from '../canvas/CanvasLoading'
import { DesignCanvas } from '../canvas/DesignCanvas'
import { ErrorBoundary } from '../canvas/ErrorBoundary'
import { PrototypeCanvas } from '../canvas/PrototypeCanvas'
import { EmptySection } from '../empty/EmptySection'
import {
  entries,
  entriesFor,
  landingSection,
  sections,
  type StudioEntry,
} from '../registry/entries'
import { PreviewControls } from '../shell/PreviewControls'
import { SideNav } from '../shell/SideNav'
import { TopNav } from '../shell/TopNav'
import { useStudio, useStudioDispatch } from '../store/store'
import { studioActions } from '../store/studioSlice'

function resizablePlatforms(entry: StudioEntry | undefined): string[] {
  if (entry?.kind === 'prototype') {
    return [...new Set(entry.prototype.devices.map(({ platform }) => platform))]
  }
  return entry?.platform ? [entry.platform] : []
}

export function StudioPage() {
  const params = useParams()
  const navigate = useNavigate()
  const dispatch = useStudioDispatch()
  const theme = useStudio((state) => state.theme)
  const sidebarOpen = useStudio((state) => state.sidebarOpen)
  const preferredPlatform = useStudio((state) => state.platformId)

  const section = sections.find(({ id }) => id === params.section)?.id ?? landingSection
  const requested = entries.find(({ id, section: of }) => of === section && id === params.entryId)
  const entry = requested ?? entriesFor(section, preferredPlatform)[0]
  const platformId = entry?.platform ?? preferredPlatform
  const resolutionId = useStudio((state) => state.resolutionIds[platformId])
  const path = entry ? `/${section}/${entry.id}` : `/${section}`
  const isCanonical = section === params.section && entry?.id === params.entryId

  useEffect(() => {
    if (platformId !== preferredPlatform) dispatch(studioActions.platformSelected(platformId))
  }, [platformId, preferredPlatform, dispatch])

  const changePlatform = (nextPlatform: string) => {
    const candidates = entriesFor(section, nextPlatform)
    const next =
      candidates.find(({ title, platform }) => title === entry?.title && platform) ?? candidates[0]
    dispatch(studioActions.platformSelected(nextPlatform))
    if (next) void navigate(`/${section}/${next.id}`)
  }

  return (
    <div
      data-studio-theme={theme}
      className="flex h-dvh flex-col bg-studio-chrome font-studio text-ui text-studio-ink antialiased"
    >
      {!isCanonical && <Navigate to={path} replace />}
      <TopNav section={section} platformId={platformId}>
        <PreviewControls platformIds={resizablePlatforms(entry)} />
      </TopNav>
      <div className="flex min-h-0 flex-1">
        <AnimatePresence initial={false}>
          {sidebarOpen && (
            <SideNav
              key="sidebar"
              section={section}
              entries={entriesFor(section, platformId)}
              platformId={platformId}
              onPlatformChange={changePlatform}
            />
          )}
        </AnimatePresence>
        <main className="relative min-w-0 flex-1 p-2 pt-0">
          <div className="h-full overflow-hidden rounded-xl bg-studio-canvas ring-1 ring-studio-line">
            <ErrorBoundary key={path} label={entry?.title ?? 'This section'}>
              <Suspense fallback={<CanvasLoading />}>
                {!entry && <EmptySection section={section} />}
                {entry?.kind === 'canvas' && (
                  <DesignCanvas key={resolutionId} definition={entry.canvas} />
                )}
                {entry?.kind === 'prototype' && <PrototypeCanvas prototype={entry.prototype} />}
              </Suspense>
            </ErrorBoundary>
          </div>
        </main>
      </div>
    </div>
  )
}
