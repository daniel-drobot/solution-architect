import { definePlatform, defineProject } from '../sdk'
import { starterTokens } from './starterTokens'

const web = definePlatform({
  id: 'web',
  label: 'Web',
  chrome: 'browser',
  defaultResolution: 'laptop',
  resolutions: [
    { id: 'desktop', label: 'Desktop', width: 1920, height: 1080 },
    { id: 'laptop', label: 'Laptop', width: 1440, height: 900 },
    { id: 'tablet', label: 'Tablet', width: 768, height: 1024 },
    { id: 'phone', label: 'Phone browser', width: 390, height: 844 },
  ],
})

const mobile = definePlatform({
  id: 'mobile',
  label: 'Mobile',
  chrome: 'phone',
  defaultResolution: 'iphone',
  resolutions: [
    { id: 'iphone', label: 'iPhone 17', width: 402, height: 874 },
    { id: 'iphone-max', label: 'iPhone 17 Pro Max', width: 440, height: 956 },
    { id: 'android', label: 'Small Android', width: 360, height: 780 },
    { id: 'tablet', label: 'Small tablet', width: 744, height: 1133 },
  ],
})

export const starterProject = defineProject({
  name: 'Untitled project',
  locales: [
    { id: 'en', label: 'English', dir: 'ltr' },
    { id: 'de', label: 'Deutsch', dir: 'ltr' },
    { id: 'ar', label: 'العربية', dir: 'rtl' },
  ],
  platforms: [web, mobile],
  tokens: starterTokens,
})
