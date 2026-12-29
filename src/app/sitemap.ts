import type { MetadataRoute } from "next";
import { isLegalNoticeComplete, SITE_URL } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", ...(isLegalNoticeComplete ? ["/mentions-legales"] : [])];
  return paths.map((path) => ({ url: new URL(path, SITE_URL).href }));
}
