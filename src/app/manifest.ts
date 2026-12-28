import type { MetadataRoute } from "next";

/** Lets phones and computers install the site as an app. The language is chosen by the middleware. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "SpeakUp",
    short_name: "SpeakUp",
    description: "Английский, программирование и математика на русском, узбекском и английском",
    start_url: "/today",
    scope: "/",
    display: "standalone",
    background_color: "#2a1433",
    theme_color: "#2a1433",
    categories: ["education"],
    icons: [
      { src: "/app/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/app/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/app/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
