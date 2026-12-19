import { ArrowDown } from "lucide-react";
import { description } from "@/data/profile";
import { skills } from "@/data/skills";
import { Projects } from "@/components/Projects";
import { Availability, Profiles, Resume } from "@/components/Links";

export default function Home() {
  return (
    <>
      <section id="home" className="wrap hero">
        <div className="copy">
          <Availability />
          <h1>
            I build intelligent,
            <br />
            <span>data-driven systems.</span>
          </h1>
          <p>{description}</p>
          <div className="buttons flex flex-wrap items-center gap-4">
            <a href="#projects" className="btn primary">
              Explore Projects <ArrowDown size={18} />
            </a>
            <Resume />
          </div>
          <Profiles />
        </div>
        <div aria-hidden="true" className="art" />
      </section>
      <Projects />
      <section id="skills" className="wrap block-section">
        <h2>Technical Skills</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {skills.map(([Icon, title, list]) => (
            <article className="skill" key={title}>
              <Icon />
              <h3>{title}</h3>
              <p>{list.join(" · ")}</p>
            </article>
          ))}
        </div>
      </section>
      <section id="contact" className="block-section">
        <div className="wrap">
          <h2>Contact</h2>
          <Availability />
          <Profiles contact />
        </div>
      </section>
    </>
  );
}
