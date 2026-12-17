import type { MetadataRoute } from "next";
// TODO: sustituir por el dominio propio cuando exista.
const base = "https://gran-gent-jordi-lp.deluxesalamander10.chatgpt.site";
export const dynamic = "force-static";
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${base}/sitemap.xml` };
}
