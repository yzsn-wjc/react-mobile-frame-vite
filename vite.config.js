import legacy from '@vitejs/plugin-legacy';
import react from '@vitejs/plugin-react-swc';
import { resolve } from 'path';
import { defineConfig, loadEnv } from 'vite';
import { createHtmlPlugin } from 'vite-plugin-html';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, `${process.cwd()}/env`, '') || {};
  return {
    publicDir: 'public',
    envDir: 'env',
    resolve: {
      alias: {
        '@': resolve(__dirname, '/src'),
        components: resolve(__dirname, '/src/components'),
        pages: resolve(__dirname, '/src/pages'),
        utils: resolve(__dirname, '/src/utils'),
        request: resolve(__dirname, '/src/request'),
        constants: resolve(__dirname, '/src/constants'),
      },
    },
    define: {
      __APP_ENV__: JSON.stringify(env.APP_ENV),
    },
    plugins: [
      legacy({
        targets: ['defaults', 'not IE 11'],
      }),
      react(),
      createHtmlPlugin({
        entry: resolve(__dirname, '/src/index.tsx'),
        template: 'template/index.html', // 这里要用相对路径
        filename: 'index.html',
        inject: {
          injectScript: true, // 确保自动注入脚本
        },
      }),
    ],
    build: {
      outDir: 'dist',
      rollupOptions: {
        external: ['react'],
        output: {
          assetFileNames: 'assets/[name].[hash].[ext]',
          globals: { react: 'React' },
        },
      },
    },
    server: {
      host: '0.0.0.0',
      port: '8080',
      proxy: {
        '/api': {
          target: 'http://localhost:3000',
          changeOrigin: true,
        },
      },
    },
  };
});
