import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: [
        "favicon.ico",
        "apple-touch-icon.png",
        "icons/icon-192.png",
        "icons/icon-512.png",
        "icons/maskable-512.png",
        "images/og-1200x630.png",
      ],
      manifest: {
        name: "Esad Doğan • Portfolio",
        short_name: "EsadDoğan",
        description:
          "React, Python ve .NET ile uçtan uca çözümler. ERP entegrasyonları, OCR ve modern web arayüzleri.",
        theme_color: "#0b0b12",
        background_color: "#0b0b12",
        display: "standalone",
        scope: "/",
        start_url: "/",
        icons: [
          {
            src: "/icons/icon-192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "/icons/icon-512.png",
            sizes: "512x512",
            type: "image/png",
          },
          {
            src: "/icons/maskable-512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "any maskable",
          },
        ],
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,svg,png,ico,jpg,jpeg,webp}"],
        navigateFallback: "index.html",
      },
    }),
  ],
});
