import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { projects, type Project } from "@/data/projects";

export function Stack({ items }: { items: string[] }) {
  return (
    <ul className="stack flex flex-wrap gap-2">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}
export function Repository({ project }: { project: Project }) {
  return (
    project.github && (
      <a className="inline-flex items-center gap-1" href={project.github}>
        GitHub <ArrowUpRight size={16} />
      </a>
    )
  );
}
export function Projects() {
  return (
    <section id="projects" className="block-section">
      <div className="wrap">
        <h2>Featured Projects</h2>
        <div className="grid lg:grid-cols-3 gap-5">
          {projects.map((p) => (
            <article key={p.slug} className="card flex flex-col">
              <div className="flex items-center justify-between">
                <span className="symbol">
                  <p.icon size={26} />
                </span>
                <small>{p.category}</small>
              </div>
              <h3>{p.title}</h3>
              <p>{p.summary}</p>
              <ul className="features">
                {p.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <Stack items={p.stack} />
              <div className="actions flex justify-between">
                <Link href={"/projects/" + p.slug}>
                  View Project <ArrowRight size={16} />
                </Link>
                <Repository project={p} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
