
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // base 必须匹配你的 GitHub 仓库名称，如果是 username.github.io 则为 '/'
  // 这里设置为相对路径以适应大多数 GitHub Pages 情况
  base: './', 
  build: {
    outDir: 'dist',
  }
});
