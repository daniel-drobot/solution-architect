import { definePlatform } from '@studio/sdk'

export const web = definePlatform({
  id: 'web',
  label: 'Web',
  chrome: 'browser',
  defaultResolution: 'laptop',
  resolutions: [
    { id: 'laptop', label: 'Laptop', width: 1280, height: 800 },
    { id: 'tablet', label: 'Tablet', width: 768, height: 1024 },
  ],
})
