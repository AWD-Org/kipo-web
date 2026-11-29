import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Kipo", short_name: "Kipo", lang: "es-MX", start_url: "/", display: "standalone",
    background_color: "#ffffff", theme_color: "#ffffff",
    icons: [{ src: "/app-icon.png", sizes: "180x180", type: "image/png" }],
  };
}
