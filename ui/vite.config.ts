import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    lib: {
      entry: 'src/repotographer-graph.ts',
      formats: ['es'],
      fileName: () => 'repotographer-graph.js'
    },
    outDir: 'dist',
    emptyOutDir: true,
    minify: 'esbuild',
    rollupOptions: {
      output: {
        inlineDynamicImports: true
      }
    }
  }
});
