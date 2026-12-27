import type { Plugin } from 'vite'

const DECLARATION =
  /^(?:export\s+)?(?:default\s+)?(?:async\s+)?(?:function\s+([A-Z]\w*)|const\s+([A-Z]\w*)\s*=\s*(?:memo|forwardRef|\(|function))/gm

export const tagComponents = (directory: string): Plugin => ({
  name: 'tag-project-components',
  enforce: 'pre',
  transform(code, id) {
    const [file = ''] = id.split('?')
    if (!file.startsWith(directory) || !file.endsWith('.tsx') || file.endsWith('.stories.tsx')) {
      return null
    }
    const source = `src/project/${file.slice(directory.length)}`
    const tags = [...code.matchAll(DECLARATION)].map(([, declared, assigned]) => {
      const name = declared ?? assigned
      return `Object.assign(${name}, { studioSource: ${JSON.stringify({ name, path: source })} });`
    })
    return tags.length > 0 ? { code: `${code}\n${tags.join('\n')}\n`, map: null } : null
  },
})
