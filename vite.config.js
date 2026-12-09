import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const buildNow = new Date();
const buildTimeDisplay = buildNow.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
    timeZone: 'Asia/Kolkata',
});
const buildTimeIso = buildNow.toISOString();

export default defineConfig({
    plugins: [react()],
    define: {
        __BUILD_TIME_DISPLAY__: JSON.stringify(buildTimeDisplay),
        __BUILD_TIME_ISO__: JSON.stringify(buildTimeIso),
    },
    build: {
        rollupOptions: {
            output: {
                manualChunks(id) {
                    if (id.includes('node_modules/react-icons')) {
                        return 'icons';
                    }
                    if (id.includes('node_modules/react-dom') || id.includes('node_modules/react-router-dom')) {
                        return 'react-vendor';
                    }
                },
            },
        },
    },
});
