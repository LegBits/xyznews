import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), 'MEDIASTACK_');
  const apiKey = env.MEDIASTACK_API_KEY?.trim();
  const isMediastackEnabled = command === 'serve' && mode !== 'test' && Boolean(apiKey);

  return {
    plugins: [react()],
    define: {
      __USE_MEDIASTACK__: JSON.stringify(isMediastackEnabled),
    },
    server: {
      proxy: isMediastackEnabled ? {
        '/api/news': {
          target: 'https://api.mediastack.com',
          changeOrigin: true,
          rewrite(path) {
            // The browser sends the keyword. Vite adds the key on the server.
            const request = new URL(path, 'http://localhost');
            const params = new URLSearchParams({
              access_key: apiKey,
              languages: 'en',
              limit: '15',
              keywords: request.searchParams.get('keywords') ?? '',
            });
            return `/v1/news?${params}`;
          },
        },
      } : {},
    },
    test: {
      environment: 'jsdom',
    },
  };
});
