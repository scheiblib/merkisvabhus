// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages demó build: DEPLOY_TARGET=gh-pages npm run build
const ghPages = process.env.DEPLOY_TARGET === 'gh-pages';

export default defineConfig({
  // TODO: ha mégis más domaint regisztrálsz, itt kell átírni.
  site: ghPages ? 'https://scheiblib.github.io' : 'https://merkisvabhus.hu',
  base: ghPages ? '/merkisvabhus' : '/',
  trailingSlash: 'always',
  integrations: [sitemap()],
  build: {
    inlineStylesheets: 'auto',
  },
  image: {
    // Kézműves fotókhoz bőven elég, cserébe gyors marad az oldal.
    responsiveStyles: true,
  },
});
