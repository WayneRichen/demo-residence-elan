import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// base: './' 讓建置結果可部署在 GitHub Pages 任意 repo 路徑下（搭配 HashRouter）
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
