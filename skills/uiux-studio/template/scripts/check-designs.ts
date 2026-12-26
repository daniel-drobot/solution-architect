import { createServer } from 'vite'

const server = await createServer({
  appType: 'custom',
  logLevel: 'error',
  cacheDir: 'node_modules/.vite-check',
  optimizeDeps: { noDiscovery: true },
  server: { middlewareMode: true, hmr: false, ws: false },
})

try {
  const { checkDesigns } = (await server.ssrLoadModule(
    '/src/studio/checks/checkDesigns.tsx',
  )) as typeof import('../src/studio/checks/checkDesigns')
  const { problems, summary } = await checkDesigns()
  for (const problem of problems) console.error(`✗ ${problem}`)
  console.log(summary)
  process.exitCode = problems.length > 0 ? 1 : 0
} finally {
  await server.close()
}
