import { handleRequest, type Assets } from './site.ts'

// The Cloudflare Worker in front of the site's files (wrangler.jsonc). What it answers is edge/site.ts.
export default {
  fetch: (request: Request, env: { ASSETS: Assets }): Promise<Response> => handleRequest(request, env.ASSETS),
}
