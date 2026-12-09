import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// React code from src/ is built into one file js/react/app.js.
// The HTML pages load it with a usual <script defer>,
// so the site still works on GitHub Pages without a build step.
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'js/react',
    emptyOutDir: true,
    rolldownOptions: {
      input: 'src/main.jsx',
      output: {
        format: 'iife',
        entryFileNames: 'app.js',
      },
    },
  },
});
