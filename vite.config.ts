import fs from 'fs';
import path from 'path';
import { defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';

function githubPagesAssetAndSpaPlugin(base: string, isGitHubPages: boolean): Plugin {
  return {
    name: 'github-pages-asset-and-spa',
    transformIndexHtml(html) {
      if (base === '/') return html;
      return html.replace(/href="\/images\//g, `href="${base}images/`);
    },
    generateBundle(_options, bundle) {
      if (base === '/') return;
      for (const chunk of Object.values(bundle)) {
        if (
          chunk.type === 'asset' &&
          chunk.fileName.endsWith('.css') &&
          typeof chunk.source === 'string'
        ) {
          chunk.source = chunk.source
            .replace(/url\('\/fonts\//g, `url('${base}fonts/`)
            .replace(/url\("\/fonts\//g, `url("${base}fonts/`)
            .replace(/url\(\/fonts\//g, `url(${base}fonts/`);
        }
      }
    },
    closeBundle() {
      if (!isGitHubPages) return;
      const distDir = path.resolve(__dirname, 'dist');
      const indexHtml = path.join(distDir, 'index.html');
      const notFoundHtml = path.join(distDir, '404.html');
      if (fs.existsSync(indexHtml)) {
        fs.copyFileSync(indexHtml, notFoundHtml);
      }
    },
  };
}

export default defineConfig(() => {
  const isGitHubPages = process.env.GITHUB_PAGES === 'true';
  const base = isGitHubPages ? '/catsncozy-v2/' : '/';

  return {
    base,
    server: {
      port: 3000,
      host: '0.0.0.0',
    },
    plugins: [react(), githubPagesAssetAndSpaPlugin(base, isGitHubPages)],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
  };
});
