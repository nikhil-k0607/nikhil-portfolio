import { origin } from "@/data/profile";
import { projects } from "@/data/projects";
export default function sitemap() {
  return ["/", ...projects.map((p) => "/projects/" + p.slug)].map((path) => ({
    url: new URL(path, origin).href,
  }));
}
