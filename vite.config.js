import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { visualizer } from 'rollup-plugin-visualizer';
import path from 'path';
import { pathToFileURL } from 'url';
import { markdownPlugin } from './scripts/markdown.mjs';

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const isAnalyze = mode === 'analyze' || process.env.ANALYZE === 'true';

  return {
    plugins: [
      react(),
      markdownPlugin(),
      {
        name: 'spotify-dev-api',
        configureServer(server) {
          server.middlewares.use('/api/spotify', async (req, res) => {
            try {
              const moduleUrl = `${pathToFileURL(path.resolve(process.cwd(), 'api/spotify.js')).href}?t=${Date.now()}`;
              const { getSpotifyData } = await import(moduleUrl);
              const data = await getSpotifyData();
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify(data));
            } catch {
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ isPlaying: false, isOffline: true }));
            }
          });
        },
      },
      ...(isAnalyze
        ? [
            visualizer({
              filename: 'dist/stats.html',
              gzipSize: true,
              brotliSize: true,
              template: 'treemap',
            }),
          ]
        : []),
    ],
    build: {
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [
              {
                name: 'vendor-motion',
                test: /node_modules[\\/]motion/,
              },
              {
                name: 'vendor-router-i18n',
                test: /node_modules[\\/](react-router|i18next|react-i18next)/,
              },
            ],
          },
        },
      },
    },
    server: {
      host: true,
      allowedHosts: true,
    },
    assetsInclude: ['**/*.glb'],
  };
});
