import type { ComponentType } from 'react'
import type { SectionId } from '../sdk'
import { FlowSketch } from './FlowSketch'
import { KitSketch } from './KitSketch'
import { PrototypeSketch } from './PrototypeSketch'

export interface EmptyContent {
  Sketch: ComponentType
  title: string
  text: string
  prompt: string
}

const kit: EmptyContent = {
  Sketch: KitSketch,
  title: 'No components yet',
  text: 'Ask your agent for the first ones. They appear here, one set per platform, as soon as the files are saved.',
  prompt:
    'Read README.md, then create the design tokens and a UI kit for each platform in src/project. The product is: ',
}

const design: EmptyContent = {
  Sketch: FlowSketch,
  title: 'No screens yet',
  text: 'Describe a feature or a user flow to your agent. Each one gets its own canvas, with arrows between the steps.',
  prompt:
    'Read README.md, then design the screens for one user flow in src/project/features, with a canvas that links them. The flow is: ',
}

const prototype: EmptyContent = {
  Sketch: PrototypeSketch,
  title: 'No prototypes yet',
  text: 'Once the screens are ready, ask your agent to connect them to mock state. You can then click through them here.',
  prompt:
    'Read README.md, then connect the finished screens into a prototype with Redux Toolkit mock state in src/project/prototype. The journey is: ',
}

export const emptyContent: Record<SectionId, EmptyContent> = {
  system: kit,
  'ui-kit': kit,
  design,
  prototype,
}
