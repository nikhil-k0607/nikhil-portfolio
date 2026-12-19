import { ArrowUpRight, Download, FileText, Mail } from "lucide-react";
import { profile } from "@/data/profile";

export function Resume({ nav = false }: { nav?: boolean }) {
  if (!profile.resume) return null;
  return (
    <>
      <a
        className="btn"
        href={profile.resume}
        target="_blank"
        rel="noopener noreferrer"
      >
        <FileText size={17} />
        {nav ? "Resume" : "View Resume"}
      </a>
      {!nav && (
        <a
          className="inline-flex items-center gap-2 py-3 text-sm font-semibold"
          href={profile.resume}
          download
        >
          <Download size={16} />
          Download Resume
        </a>
      )}
    </>
  );
}

export function Profiles({ contact = false }: { contact?: boolean }) {
  const { email, github, linkedin } = profile;
  if (!(github || linkedin || (contact && email))) return null;
  return (
    <div className="flex flex-wrap items-center gap-5 text-sm font-semibold my-6">
      {contact && email && (
        <a className="btn primary" href={"mailto:" + email}>
          <Mail size={17} />
          {email}
        </a>
      )}
      {github && (
        <a href={github}>
          GitHub <ArrowUpRight size={15} />
        </a>
      )}
      {linkedin && (
        <a href={linkedin}>
          LinkedIn <ArrowUpRight size={15} />
        </a>
      )}
    </div>
  );
}

export function Availability() {
  return (
    <span className="status">
      <i />
      Open to full-time opportunities
    </span>
  );
}
