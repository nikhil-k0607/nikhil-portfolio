import Link from "next/link";
export default function Missing() {
  return (
    <section className="wrap detail">
      <h1>Page not found</h1>
      <Link href="/#projects">Explore projects</Link>
    </section>
  );
}
