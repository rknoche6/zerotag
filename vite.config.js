import { defineConfig } from 'vite';
import { cloudflare } from '@cloudflare/vite-plugin';

// Builds the Worker (worker/index.js) and ships public/ as its static assets.
export default defineConfig({ plugins: [cloudflare()] });
