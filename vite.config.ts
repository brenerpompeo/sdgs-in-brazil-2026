import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Caminhos absolutos: com rotas reais (/2026, /edicoes) um base relativo
  // quebraria JS/CSS em URLs com barra final ou mais de um segmento. O site
  // oficial é servido na raiz do domínio (Vercel). Se o GitHub Pages voltar a
  // ser usado num subcaminho, ajuste o base para esse caminho.
  base: '/',
  server: {
    port: 3000,
    host: true
  }
});
