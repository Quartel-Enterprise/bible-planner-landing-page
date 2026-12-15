import { next } from '@vercel/functions'
import { handleEpisodeLink } from './edge/episode-link.ts'

// Vercel runs this before the files and the rewrites of vercel.json, only for an episode's share link
// (see docs/episode-links.md). Any other path under /e/ goes on to the landing.
export const config = { matcher: '/e/:path*' }

export default async function middleware(request: Request): Promise<Response> {
  return (await handleEpisodeLink(request)) ?? next()
}
