import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { tagComponents } from './scripts/tag-components.ts'

const fromRoot = (path: string) => fileURLToPath(new URL(path, import.meta.url))

const projectDirectory = fromRoot('./src/project/')
const stylesheet = fromRoot('./src/studio/app/studio.css')

const rescanNewProjectFiles = (): Plugin => ({
  name: 'rescan-new-project-files',
  configureServer({ watcher, environments: { client } }) {
    let pending: NodeJS.Timeout | undefined
    watcher.on('add', (file) => {
      if (!file.startsWith(projectDirectory)) return
      clearTimeout(pending)
      pending = setTimeout(() => {
        for (const module of client.moduleGraph.getModulesByFile(stylesheet) ?? []) {
          void client.reloadModule(module)
        }
      }, 100)
    })
  },
})

export default defineConfig({
  plugins: [tagComponents(projectDirectory), react(), tailwindcss(), rescanNewProjectFiles()],
  build: { chunkSizeWarningLimit: 2000 },
  resolve: {
    alias: {
      '@studio': fromRoot('./src/studio'),
      '@project': fromRoot('./src/project'),
    },
  },
})
