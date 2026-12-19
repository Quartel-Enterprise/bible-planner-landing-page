import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import cssInjectedByJs from 'vite-plugin-css-injected-by-js'
import { agentFiles, noscript } from './scripts/agent-files.ts'
import { COPY } from './src/landing/copy.ts'

// The files programs read instead of the page (scripts/agent-files.ts), written at build and served by `npm run dev`.
const forAgents = (): Plugin => {
  const files = agentFiles(COPY)
  const body = noscript(COPY)
  // As Pages types them, so that `npm run dev` answers what the site does.
  const types: Record<string, string> = { md: 'text/markdown', xml: 'application/xml' }
  return {
    name: 'agent-files',
    transformIndexHtml: (html) => html.replace('<div id="root"></div>', (root) => `${root}\n  ${body}`),
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        const name = (request.url ?? '').split('?')[0].slice(1)
        const file = files[name]
        if (file === undefined) return next()
        response.setHeader('Content-Type', `${types[name.split('.').pop() ?? ''] ?? 'text/plain'}; charset=utf-8`)
        response.end(file)
      })
    },
    generateBundle() {
      for (const [fileName, source] of Object.entries(files)) this.emitFile({ type: 'asset', fileName, source })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), cssInjectedByJs(), forAgents()],
})
