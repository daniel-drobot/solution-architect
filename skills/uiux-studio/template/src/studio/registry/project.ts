import type { StudioProject } from '../sdk'
import { starterProject } from '../starter/starterProject'

const modules = import.meta.glob<StudioProject>('/src/project/project.config.ts', {
  eager: true,
  import: 'project',
})

const [found] = Object.values(modules)

export const project = found ?? starterProject
export const usesStarter = found === undefined
