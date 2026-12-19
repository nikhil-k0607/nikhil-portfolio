import { origin } from "@/data/profile";
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("sitemap.xml", origin).href,
  };
}
