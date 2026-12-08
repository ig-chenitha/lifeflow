import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { readFileSync } from 'node:fs';

const tauriConfig = JSON.parse(readFileSync('./src-tauri/tauri.conf.json', 'utf8'));
const updaterKey = tauriConfig?.plugins?.updater?.pubkey || '';
const updaterEnabled = Boolean(
  process.env.TAURI_SIGNING_PRIVATE_KEY &&
  updaterKey &&
  updaterKey !== 'MINISIGN_PUBLIC_KEY_REQUIRED'
);

export default defineConfig({
  plugins: [react()],
  define: {
    'import.meta.env.VITE_APP_VERSION': JSON.stringify(process.env.npm_package_version || tauriConfig.version || '1.0.3'),
    'import.meta.env.VITE_UPDATER_ENABLED': JSON.stringify(updaterEnabled ? 'true' : 'false')
  },
  clearScreen: false,
  server: { strictPort: true, host: '0.0.0.0' }
});
