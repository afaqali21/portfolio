import Image from "next/image";
import type { Project } from "@/types";
import { domainOf } from "@/lib/data";
import { BrowserDots, NewTabHint, tag } from "./ui";

export default function SiteCard({ project }: { project: Project }) {
  const cta = project.category === "app" ? "Open app ↗" : "Visit site ↗";
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className="site block overflow-hidden rounded-[18px] border border-line bg-card text-text no-underline"
    >
      <div className="flex items-center gap-[7px] border-b border-line px-3.5 py-3">
        <BrowserDots />
        <span className="ml-2 min-w-0 flex-1 truncate rounded-lg bg-chip px-3 py-1.5 font-mono text-[13px] text-text-soft">
          {domainOf(project.url)}
        </span>
      </div>
      <div className="relative h-[190px] bg-card-deep">
        <Image
          src={project.image}
          alt={`Homepage of the ${project.name} website`}
          fill
          sizes="(min-width: 1200px) 371px, (min-width: 768px) 50vw, 100vw"
          className="object-cover object-left-top"
        />
      </div>
      <div className="flex items-center justify-between gap-3 px-[18px] py-4">
        <span className="min-w-0">
          <span className="block text-[17px] font-semibold text-text">{project.name}</span>
          <span className="font-mono text-[13px] text-muted">{project.categoryLabel}</span>
        </span>
        <span className="shrink-0 text-[15px] font-semibold text-accent">{cta}</span>
      </div>
      <ul className="flex flex-wrap gap-1.5 px-[18px] pb-[18px]">
        {project.whatIDid.map((item) => (
          <li key={item} className={tag}>
            {item}
          </li>
        ))}
      </ul>
      <NewTabHint />
    </a>
  );
}
