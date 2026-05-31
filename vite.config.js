import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),

    VitePWA({
      registerType: "autoUpdate",
      injectRegister: "auto",

      includeAssets: [
        "favicon-16x16.png",
        "favicon-32x32.png",
        "apple-touch-icon.png",
        "auvra-app-icon-192.png",
        "auvra-app-icon-512.png",
        "auvra-maskable-192.png",
        "auvra-maskable-512.png",
      ],

      manifest: {
        id: "/",
        name: "AUVRA Investment Tracker",
        short_name: "AUVRA",
        description: "Personal portfolio and SIP tracking app",

        start_url: "/",
        scope: "/",
        display: "standalone",
        orientation: "portrait",

        theme_color: "#020617",
        background_color: "#020617",

        icons: [
          {
            src: "/auvra-app-icon-192.png",
            sizes: "192x192",
            type: "image/png",
            purpose: "any",
          },
          {
            src: "/auvra-app-icon-512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "any",
          },
          {
            src: "/auvra-maskable-192.png",
            sizes: "192x192",
            type: "image/png",
            purpose: "maskable",
          },
          {
            src: "/auvra-maskable-512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable",
          },
        ],
      },

      workbox: {
        globPatterns: ["**/*.{js,css,html,ico,png,svg,webmanifest}"],
      },
    }),
  ],
});