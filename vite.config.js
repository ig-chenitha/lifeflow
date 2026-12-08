import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  define: {
    'import.meta.env.VITE_APP_VERSION': JSON.stringify(process.env.npm_package_version || '1.0.3'),
    'import.meta.env.VITE_UPDATER_ENABLED': JSON.stringify(Boolean(process.env.TAURI_SIGNING_PRIVATE_KEY))
  },
  clearScreen: false,
  server: { strictPort: true, host: '0.0.0.0' }
});
