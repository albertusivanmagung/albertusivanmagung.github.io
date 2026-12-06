import { defineConfig } from 'astro/config';

// Repo name "albertusivanmagung.github.io" -> base "/".
// If you deploy to a different repo (e.g. "portfolio"), set base: '/portfolio'.
export default defineConfig({
  site: 'https://albertusivanmagung.github.io',
  base: '/',
  trailingSlash: 'ignore',
  build: { assets: 'assets' }, // avoid '_astro' (Jekyll ignores underscore folders)
});
