// vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
    plugins: [react(), tailwindcss()],
    resolve: {
        dedupe: ["react", "react-dom"], // مهم لتفادي تحميل نسختين من React
    },
    optimizeDeps: {
        force: true, // إجبار إعادة pre-bundle
    },
    server: { strictPort: true },
});
