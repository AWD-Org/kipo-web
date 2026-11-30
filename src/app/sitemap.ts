import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  // Fecha del build: cada publicación le dice a Google que hubo cambios.
  const now = new Date();
  return [
    { url: `${site.url}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/soporte/`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${site.url}/privacidad/`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${site.url}/terminos/`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];
}
