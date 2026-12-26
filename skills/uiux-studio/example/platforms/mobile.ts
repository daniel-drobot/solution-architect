import { definePlatform } from '@studio/sdk'

export const mobile = definePlatform({
  id: 'mobile',
  label: 'Mobile',
  chrome: 'phone',
  defaultResolution: 'iphone',
  resolutions: [
    { id: 'iphone', label: 'iPhone 17', width: 402, height: 874 },
    { id: 'android', label: 'Small Android', width: 360, height: 780 },
  ],
})
