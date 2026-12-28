// The list of pages for Google. Service pages without projects stay out of it.
import { SITE_URL } from "../config";
import { projects, projectsFor } from "../data/projects";
import { services } from "../data/services";

export function GET() {
  const paths = [
    "",
    "prices/",
    "about/",
    "faq/",
    "projects/",
    ...services.filter((s) => projectsFor(s.id).length > 0).map((s) => `projects/${s.id}/`),
    ...projects.map((p) => `projects/${p.slug}/`),
  ];
  const urls = paths.map((path) => `  <url><loc>${new URL(path, SITE_URL).href}</loc></url>`).join("\n");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
}
