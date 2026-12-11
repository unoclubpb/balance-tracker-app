import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({plugins:[react()],base:'/balance-tracker-app/',build:{rollupOptions:{input:{main:'index.html',matt:'matt/index.html'}}}});
