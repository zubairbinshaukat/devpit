// Docs pages with `noindex: true` in their frontmatter, as URL paths
// ("/docs/settings"). Read straight from the content files so the sitemap
// filter in astro.config.mjs and the checks agree with routeData.ts, which
// emits `noindex, follow` for the same pages.
import { loadPages } from './pages.mjs';

/** Set of URL paths (with the /docs base, no trailing slash) marked noindex. */
export function noindexPaths() {
  return new Set(
    loadPages()
      .filter((p) => p.data.noindex === true)
      .map((p) => p.urlPath),
  );
}

/** True when a full or path URL is a frontmatter-noindex page. */
export function isNoindexUrl(url, paths = noindexPaths()) {
  const p = new URL(url, 'https://x.invalid').pathname.replace(/(\/index)?(\.html)?\/?$/, '');
  return paths.has(p);
}
