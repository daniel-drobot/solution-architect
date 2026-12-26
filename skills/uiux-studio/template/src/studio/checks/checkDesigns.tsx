import type { ReactNode } from 'react'
import { renderToString } from 'react-dom/server'
import { PreviewSurface } from '../preview/PreviewSurface'
import { StoryContent } from '../preview/StoryContent'
import { entries } from '../registry/entries'
import { project, usesStarter } from '../registry/project'
import { loadCanvas } from '../registry/stories'
import type { CanvasDefinition, Platform, PrototypeDefinition, Story, ThemeId } from '../sdk'
import type { PreviewEnvironment } from '../sdk/preview'
import { contrastRatio } from '../specimens/contrast'

const MINIMUM_CONTRAST = 4.5
const themes: ThemeId[] = ['light', 'dark']

const message = (error: unknown) => (error instanceof Error ? error.message : String(error))

function environmentsFor(platform: Platform): PreviewEnvironment[] {
  const resolution = platform.resolutions.find(({ id }) => id === platform.defaultResolution)
  if (!resolution) throw new Error(`Platform "${platform.id}" has no default resolution`)
  return themes.flatMap((theme) =>
    project.locales.map((locale) => ({ theme, locale, platform, resolution })),
  )
}

const platformsFor = (id: string | undefined) =>
  id ? project.platforms.filter((platform) => platform.id === id) : project.platforms

const rendersOf = (story: Story) =>
  Object.entries(story.kind === 'screen' ? story.states : story.variants)

function checkRender(label: string, platforms: Platform[], render: () => ReactNode) {
  const failures = new Set<string>()
  for (const environment of platforms.flatMap(environmentsFor)) {
    try {
      renderToString(
        <PreviewSurface environment={environment} mode="component">
          <StoryContent render={render} />
        </PreviewSurface>,
      )
    } catch (error) {
      failures.add(`${label}, ${environment.locale.id}: ${message(error)}`)
    }
  }
  return [...failures]
}

async function checkCanvas(canvas: CanvasDefinition) {
  try {
    const { stories } = await loadCanvas(canvas)
    return [...stories].flatMap(([ref, story]) =>
      ref.startsWith('studio/')
        ? []
        : rendersOf(story).flatMap(([name, render]) =>
            checkRender(`${ref} "${name}"`, platformsFor(canvas.platform), render),
          ),
    )
  } catch (error) {
    return [`Canvas "${canvas.id}": ${message(error)}`]
  }
}

function checkPrototype({ id, devices }: PrototypeDefinition) {
  return devices
    .filter(({ platform }) => platformsFor(platform).length === 0)
    .map((device) => `Prototype "${id}": device "${device.id}" uses an unknown platform`)
}

function checkIds() {
  const paths = entries.map(({ section, id }) => `${section}/${id}`)
  return [...new Set(paths.filter((path, index) => paths.indexOf(path) !== index))].map(
    (path) => `Two entries share the id "${path}"`,
  )
}

function checkTokens() {
  const { colors, contrastPairs, typography } = project.tokens
  const contrast = themes.flatMap((theme) =>
    contrastPairs.flatMap(({ label, foreground, background }) => {
      const color = colors[theme][foreground]
      const surface = colors[theme][background]
      if (!color || !surface) return [`Contrast pair "${label}" uses a color missing in ${theme}`]
      const ratio = contrastRatio(color, surface)
      return ratio >= MINIMUM_CONTRAST
        ? []
        : [`Contrast "${label}" is ${ratio.toFixed(1)}:1 in ${theme}, below ${MINIMUM_CONTRAST}`]
    }),
  )
  const scales = project.platforms
    .filter(({ id }) => !typography[id])
    .map(({ id }) => `Platform "${id}" has no type scale in tokens.typography`)
  return [...contrast, ...scales]
}

export async function checkDesigns() {
  const canvases = entries.flatMap((entry) => (entry.kind === 'canvas' ? [entry.canvas] : []))
  const prototypes = entries.flatMap((entry) =>
    entry.kind === 'prototype' ? [entry.prototype] : [],
  )
  const problems = [
    ...checkIds(),
    ...checkTokens(),
    ...(await Promise.all(canvases.map(checkCanvas))).flat(),
    ...prototypes.flatMap(checkPrototype),
  ]
  const name = usesStarter ? 'No project found in src/project, starter' : project.name
  return {
    problems,
    summary: `${name}: ${canvases.length} canvases, ${prototypes.length} prototypes, ${problems.length} problems`,
  }
}
