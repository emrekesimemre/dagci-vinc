import type { MetadataRoute } from "next";
import { site } from "@/data/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    // Canli musteri kurulumunda index iznini acin
    rules: { userAgent: "*", disallow: "/" },
    sitemap: `${site.siteUrl}/sitemap.xml`,
  };
}
