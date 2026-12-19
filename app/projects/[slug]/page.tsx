import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { projects } from "@/data/projects";
import { Stack, Repository } from "@/components/Projects";

type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () =>
  projects.map(({ slug }) => ({ slug }));
async function project({ params }: Props) {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const { title, summary: description } = await project(props);
  return { title, description, openGraph: { title, description } };
}
export default async function Details(props: Props) {
  const p = await project(props);
  return (
    <article className="wrap detail">
      <Link href="/#projects">
        <ArrowLeft size={16} />
        All projects
      </Link>
      <div className="flex gap-4 items-center mt-12">
        <span className="symbol">
          <p.icon />
        </span>
        <small>{p.category}</small>
      </div>
      <h1>{p.title}</h1>
      <p>{p.summary}</p>
      <Repository project={p} />
      <h2>Business problem</h2>
      <p>{p.problem}</p>
      <h2>Proposed solution</h2>
      <p>{p.solution}</p>
      <h2>Key features</h2>
      <ul className="features">
        {p.features.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
      <h2>Technology stack</h2>
      <Stack items={p.stack} />
      <h2>Technical decisions</h2>
      <p>{p.decisions}</p>
      <h2>Implementation</h2>
      <p>{p.implementation}</p>
    </article>
  );
}
