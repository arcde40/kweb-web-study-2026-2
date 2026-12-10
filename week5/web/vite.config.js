import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    // 화면(5173번)에서 /posts로 보낸 요청을 서버(3000번)로 넘겨줍니다.
    // 브라우저 입장에서는 같은 주소라서 CORS 문제가 생기지 않습니다.
    proxy: {
      '/posts': process.env.API_URL || 'http://localhost:3000',
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: './src/setupTests.js',
  },
});
