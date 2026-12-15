import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { createBrowserSessionHandler } from './server/browser-session.js';

export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    {
      name: 'sona-browser-session',
      configureServer(server) {
        const env = loadEnv(mode, server.config.envDir, ['SONA_', 'VITE_']);
        const handler = createBrowserSessionHandler({
          localDev: true,
          getApiUrl: () => env.SONA_API_URL ?? env.VITE_API_URL ?? 'http://localhost:8080/api/v1',
        });
        server.middlewares.use('/api/session', (req, res, next) => {
          if (((req as { url?: string }).url ?? '').split('?')[0] !== '/') return next();
          void handler(req, res);
        });
      },
    },
  ],
  server: { port: 3000 },
}));
