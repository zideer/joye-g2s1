import { defineConfig } from 'vite';

// GitHub Pages 项目站点地址：https://zideer.github.io/joye-g2s1/
export default defineConfig({
  base: '/joye-g2s1/',
  server: {
    port: 5175,
    open: false
  },
  preview: {
    port: 4175
  },
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
    chunkSizeWarningLimit: 900
  }
});
