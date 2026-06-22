import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true,
    proxy: {
      "/api/auth": { target: "http://localhost:5005", changeOrigin: true },
      "/api/users": { target: "http://localhost:5005", changeOrigin: true },
      "/api/restaurants": { target: "http://localhost:5001", changeOrigin: true },
      "/api/categories": { target: "http://localhost:5001", changeOrigin: true },
      "/api/menuitems": { target: "http://localhost:5001", changeOrigin: true },
      "/api/cart": { target: "http://localhost:5002", changeOrigin: true },
      "/api/orders": { target: "http://localhost:5003", changeOrigin: true },
      "/api/messages": { target: "http://localhost:5006", changeOrigin: true },
    },
  },
});
