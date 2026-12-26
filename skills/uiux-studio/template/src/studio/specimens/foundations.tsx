import type { ReactNode } from 'react'
import { project, usesStarter } from '../registry/project'
import { defineCanvas, defineComponent, type ComponentStory } from '../sdk'
import { ColorContrast, ColorPalette, ColorRoles } from './ColorSpecimens'
import { MotionScale } from './MotionScale'
import { ElevationScale, RadiusScale, SpacingScale } from './ShapeSpecimens'
import { TypeSpecimen } from './TypeSpecimen'

const single = (
  title: string,
  width: number,
  render: () => ReactNode,
  description?: string,
): ComponentStory => defineComponent({ title, width, description, variants: { default: render } })

const { platforms } = project

const starterNote = usesStarter
  ? 'Starter values. They are replaced once src/project has its own.'
  : undefined

export const foundationStories: Record<string, ComponentStory> = {
  'studio/roles': single(
    'Color roles',
    860,
    () => <ColorRoles />,
    'Components use these names, never raw values. Switch the theme to compare.',
  ),
  'studio/contrast': single('Contrast', 480, () => <ColorContrast />),
  'studio/palette': single('Palette', 1000, () => <ColorPalette />),
  'studio/spacing': single('Spacing', 380, () => <SpacingScale />),
  'studio/radius': single('Radius', 560, () => <RadiusScale />),
  'studio/elevation': single('Elevation', 500, () => <ElevationScale />),
  'studio/motion': single(
    'Motion',
    1000,
    () => <MotionScale />,
    'Each token plays at its real speed.',
  ),
  ...Object.fromEntries(
    platforms.flatMap((platform) => [
      [
        `studio/type-${platform.id}`,
        single(`${platform.label} type scale`, 720, () => (
          <TypeSpecimen platformId={platform.id} />
        )),
      ],
    ]),
  ),
}

export const foundationCanvases = [
  defineCanvas({
    id: 'colors',
    section: 'system',
    group: 'Foundations',
    title: 'Colors',
    order: 1,
    rows: [
      {
        title: 'Colors',
        note: starterNote,
        items: [
          { id: 'roles', ref: 'studio/roles' },
          { id: 'contrast', ref: 'studio/contrast' },
        ],
      },
      { title: 'Raw values', items: [{ id: 'palette', ref: 'studio/palette' }] },
    ],
  }),
  defineCanvas({
    id: 'typography',
    section: 'system',
    group: 'Foundations',
    title: 'Typography',
    order: 2,
    rows: [
      {
        title: 'Typography',
        note: starterNote,
        items: platforms.map(({ id }) => ({ id, ref: `studio/type-${id}` })),
      },
    ],
  }),
  defineCanvas({
    id: 'shape',
    section: 'system',
    group: 'Foundations',
    title: 'Spacing, shape, motion',
    order: 3,
    rows: [
      {
        title: 'Spacing and shape',
        note: starterNote,
        items: ['spacing', 'radius', 'elevation'].map((id) => ({ id, ref: `studio/${id}` })),
      },
      { title: 'Timing', items: [{ id: 'motion', ref: 'studio/motion' }] },
    ],
  }),
]
