import type { MetadataRoute } from 'next'
import { readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { SITE } from '@/lib/brand'
import { SCENARIOS } from '@/lib/scenarios'

export const dynamic = 'force-static'

function routes(dir: string, base = ''): string[] {
  const out: string[] = []
  for (const name of readdirSync(dir)) {
    const path = join(dir, name)
    if (!statSync(path).isDirectory()) {
      if (name === 'page.tsx') out.push(base || '/')
    } else if (!name.startsWith('[') && !name.startsWith('(') && !name.startsWith('_')) {
      out.push(...routes(path, `${base}/${name}`))
    }
  }
  return out
}

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...routes(join(process.cwd(), 'app')), ...SCENARIOS.map((s) => `/scenarios/${s.slug}`)]
  return paths.sort().map((p) => ({ url: `${SITE.url}${p === '/' ? '' : p}` }))
}
