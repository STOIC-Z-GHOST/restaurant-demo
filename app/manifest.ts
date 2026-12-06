import type { MetadataRoute } from "next";

// Makes the site installable ("Add to Home Screen" / "Install app").
// Served at /manifest.webmanifest and linked automatically.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "AHADU — Restaurant & Café",
    short_name: "AHADU",
    description:
      "Menu, gallery and table reservations for AHADU, Bole, Addis Ababa.",
    id: "/",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    // shown by the OS while the app launches, before our own splash plays
    background_color: "#000000",
    theme_color: "#0f3350",
    lang: "en",
    categories: ["food", "lifestyle"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    // long-press the app icon for these
    shortcuts: [
      { name: "Menu", url: "/menu", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
      { name: "Reserve a table", url: "/reservations", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
    ],
  };
}
