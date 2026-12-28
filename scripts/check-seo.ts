import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { CITIES, SERVICES } from '../src/data/seo';
import { PROJECTS } from '../src/data/projects';
import { getRouteMeta, PUBLIC_PATHS, SITE_URL } from '../src/data/routeMeta';

const canonicalPaths = PUBLIC_PATHS;
assert.equal(new Set(canonicalPaths).size, canonicalPaths.length, 'Duplicate public path');
const sitemap = readFileSync('public/sitemap.xml', 'utf8');
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
assert.equal(new Set(urls).size, urls.length, 'Duplicate sitemap URL');
assert.deepEqual([...urls].sort(), canonicalPaths.map(path => `${SITE_URL}${path}`).sort(), 'Sitemap must contain exactly the public canonical routes');
const titles = new Set<string>();
for (const pathname of canonicalPaths) {
  const meta = getRouteMeta(pathname);
  assert.ok(meta?.description && meta.canonical && meta.ogImage, `Missing metadata: ${pathname}`);
  assert.equal(meta.canonical, `${SITE_URL}${pathname}`);
  assert.equal(meta.robots, 'index, follow, max-image-preview:large');
  assert.ok(!titles.has(meta.title), `Duplicate title: ${meta.title}`);
  titles.add(meta.title);
  assert.ok(existsSync(`public${new URL(meta.ogImage).pathname}`), `Missing social image: ${meta.ogImage}`);
  for (const crumb of meta.breadcrumbs ?? []) assert.ok(getRouteMeta(new URL(crumb.url).pathname), `Broken breadcrumb: ${crumb.url}`);
}
for (const pathname of ['/missing', '/enduit/missing', '/missing/cambrai-59400', '/administrator', '/admin-fake', '/realisations/missing', '/enduit/douai-59500', '/a/b/c']) {
  assert.equal(getRouteMeta(pathname), null, `Unknown route accepted: ${pathname}`);
}
for (const photo of PROJECTS.flatMap(project => project.photos)) {
  for (const suffix of ['', '-640']) assert.ok(existsSync(`public/realisations/${photo.file}${suffix}.webp`), `Missing photo: ${photo.file}${suffix}`);
}
assert.equal(getRouteMeta('/admin')?.robots, 'noindex, nofollow');
console.log(`SEO checks passed: ${canonicalPaths.length} canonical pages, ${CITIES.length} cities, ${SERVICES.length} service pages, ${PROJECTS.length} projects.`);
