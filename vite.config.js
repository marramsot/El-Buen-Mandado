import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],

  // Ruta para GitHub Pages.
  base: "/El-Buen-Mandado/",

  // Configuración de las pruebas unitarias.
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: "./src/setupTests.js",
    css: true,
  },
});