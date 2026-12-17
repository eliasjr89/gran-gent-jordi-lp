import type { MetadataRoute } from "next";
// TODO: sustituir por el dominio propio cuando exista.
const base = "https://gran-gent-jordi-lp.deluxesalamander10.chatgpt.site";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${base}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/jordi-lp/`, changeFrequency: "monthly", priority: 0.8 },
  ];
}
