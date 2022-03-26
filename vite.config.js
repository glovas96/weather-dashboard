const path = require('path');
const react = require('@vitejs/plugin-react');

module.exports = {
  base: '/weather-dashboard/',
  plugins: [react()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
};