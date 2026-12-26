import type { CanvasDefinition, PrototypeDefinition, SectionId } from '../sdk'
import { foundationCanvases } from '../specimens/foundations'

const canvasModules = import.meta.glob<Record<string, CanvasDefinition>>(
  '/src/project/**/*.canvas.ts',
  { eager: true },
)
const prototypeModules = import.meta.glob<Record<string, PrototypeDefinition>>(
  '/src/project/**/*.prototype.ts',
  { eager: true },
)

const DEFAULT_ORDER = 100

interface EntryBase {
  id: string
  section: SectionId
  platform?: string
  group: string
  title: string
  order: number
}

export type StudioEntry = EntryBase &
  (
    | { kind: 'canvas'; canvas: CanvasDefinition }
    | { kind: 'prototype'; prototype: PrototypeDefinition }
  )

const exportsOf = <Definition>(modules: Record<string, Record<string, Definition>>) =>
  Object.values(modules).flatMap((module) => Object.values(module))

const canvasEntries = [...foundationCanvases, ...exportsOf(canvasModules)].map(
  (canvas): StudioEntry => ({
    kind: 'canvas',
    canvas,
    id: canvas.id,
    section: canvas.section,
    platform: canvas.platform,
    group: canvas.group,
    title: canvas.title,
    order: canvas.order ?? DEFAULT_ORDER,
  }),
)

const prototypeEntries = exportsOf(prototypeModules).map((prototype): StudioEntry => ({
  kind: 'prototype',
  prototype,
  id: prototype.id,
  section: 'prototype',
  platform: prototype.platform,
  group: prototype.group,
  title: prototype.title,
  order: prototype.order ?? DEFAULT_ORDER,
}))

export const entries = [...canvasEntries, ...prototypeEntries].toSorted((a, b) => a.order - b.order)

export const sections: { id: SectionId; label: string }[] = [
  { id: 'system', label: 'Design System' },
  { id: 'ui-kit', label: 'UI Kit' },
  { id: 'design', label: 'Design' },
  { id: 'prototype', label: 'Prototype' },
]

export const entriesFor = (section: SectionId, platformId: string) =>
  entries.filter(
    (entry) => entry.section === section && (!entry.platform || entry.platform === platformId),
  )

export const hasPlatforms = (section: SectionId) =>
  entries.some((entry) => entry.section === section && entry.platform)

export const landingSection: SectionId = entries.some(({ section }) => section === 'design')
  ? 'design'
  : 'system'
