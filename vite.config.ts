import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    allowedHosts: ["7e11-2804-1b3-ae80-c419-f1ab-edc5-943f-454d.ngrok-free.app"]
  }
})
