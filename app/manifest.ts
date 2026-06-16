import type { MetadataRoute } from "next";

// Statik export uyumu: manifest.webmanifest route handler'ı her zaman statik üretilmeli.
export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Manavgat Butik",
    short_name: "MB",
    description: "Manavgat'ın kalbinden seçilmiş koleksiyonlar.",
    start_url: "/tr",
    display: "standalone",
    theme_color: "#121110",
    background_color: "#F6F4EF",
    icons: [
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-32.png", sizes: "32x32", type: "image/png" },
    ],
  };
}
