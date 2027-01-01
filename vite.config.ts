import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import type { Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { PROJECTS_DATA } from './src/features/projects/data/projects';
import { getSeoMetadata, getSeoPaths } from './src/shared/seo/metadata';

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character] as string);
}

function setMeta(html: string, attribute: 'name' | 'property', key: string, content: string): string {
  const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const tag = `<meta ${attribute}="${key}" content="${escapeHtml(content)}" />`;
  const expression = new RegExp(`<meta\\s+[^>]*${attribute}=["']${escapedKey}["'][^>]*>`, 'i');
  return expression.test(html) ? html.replace(expression, tag) : html.replace('</head>', `    ${tag}\n  </head>`);
}

function withSeoMetadata(html: string, pathname: string): string {
  const metadata = getSeoMetadata(pathname);
  let output = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(metadata.title)}</title>`);
  output = output.replace(/<link\s+rel=["']canonical["'][^>]*>/i, `<link rel="canonical" href="${escapeHtml(metadata.canonicalUrl)}" />`);

  const tags: [ 'name' | 'property', string, string ][] = [
    ['name', 'description', metadata.description],
    ['name', 'robots', metadata.robots],
    ['property', 'og:title', metadata.title],
    ['property', 'og:description', metadata.description],
    ['property', 'og:type', metadata.openGraphType],
    ['property', 'og:url', metadata.canonicalUrl],
    ['property', 'og:image', metadata.imageUrl],
    ['property', 'og:image:width', '1200'],
    ['property', 'og:image:height', '630'],
    ['property', 'og:image:type', 'image/png'],
    ['property', 'og:image:alt', `${metadata.title} — KernBuild`],
    ['name', 'twitter:card', 'summary_large_image'],
    ['name', 'twitter:url', metadata.canonicalUrl],
    ['name', 'twitter:title', metadata.title],
    ['name', 'twitter:description', metadata.description],
    ['name', 'twitter:image', metadata.imageUrl],
    ['name', 'twitter:image:alt', `${metadata.title} — KernBuild`],
  ];
  for (const [attribute, key, content] of tags) output = setMeta(output, attribute, key, content);

  const jsonLd = JSON.stringify(metadata.structuredData).replace(/</g, '\\u003c');
  return output.replace(
    /<script id="seo-jsonld" type="application\/ld\+json">[\s\S]*?<\/script>/i,
    `<script id="seo-jsonld" type="application/ld+json">${jsonLd}</script>`,
  );
}

function staticSeoPages(): Plugin {
  return {
    name: 'kernbuild-static-seo-pages',
    apply: 'build',
    async closeBundle() {
      const outputDirectory = resolve(process.cwd(), 'dist');
      const indexHtml = await readFile(resolve(outputDirectory, 'index.html'), 'utf8');
      await writeFile(resolve(outputDirectory, 'index.html'), withSeoMetadata(indexHtml, '/'));

      for (const pathname of getSeoPaths()) {
        if (pathname === '/') continue;
        const pageDirectory = resolve(outputDirectory, pathname.slice(1));
        await mkdir(pageDirectory, { recursive: true });
        await writeFile(resolve(pageDirectory, 'index.html'), withSeoMetadata(indexHtml, pathname));
      }

      const sitemapEntries = getSeoPaths().map(pathname => {
        const canonicalUrl = getSeoMetadata(pathname).canonicalUrl;
        return `  <url><loc>${escapeHtml(canonicalUrl)}</loc></url>`;
      });
      await writeFile(
        resolve(outputDirectory, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries.join('\n')}\n</urlset>\n`,
      );
    },
  };
}

export default defineConfig({
  plugins: [react(), staticSeoPages()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('/node_modules/')) return;
          if (/\/node_modules\/(react|react-dom|react-router-dom|scheduler|@remix-run\/router)\//.test(id)) return 'vendor-react';
          if (/\/node_modules\/(gsap|@gsap\/react)\//.test(id)) return 'vendor-gsap';
          if (/\/node_modules\/motion\//.test(id)) return 'vendor-motion';
          if (/\/node_modules\/lenis\//.test(id)) return 'vendor-lenis';
          if (/\/node_modules\/three\//.test(id)) return 'vendor-three';
          if (/\/node_modules\/@emailjs\//.test(id)) return 'vendor-emailjs';
        },
      },
    },
  },
});
