import { defineProject } from '@studio/sdk'
import { tokens } from './design-system/tokens'
import { locales } from './i18n/locales'
import { mobile } from './platforms/mobile'
import { web } from './platforms/web'

export const project = defineProject({
  name: 'Corner Library',
  locales,
  platforms: [web, mobile],
  tokens,
})
