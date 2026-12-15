import { handleRequest, type Assets } from '../edge/site.ts'

// The Pages Function in front of the site's files: Cloudflare Pages runs it for every path public/_routes.json
// doesn't leave out. What it answers is edge/site.ts; see docs/hosting.md.
export const onRequest = (context: { request: Request; env: { ASSETS: Assets } }): Promise<Response> =>
  handleRequest(context.request, context.env.ASSETS)
