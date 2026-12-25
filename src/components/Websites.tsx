import { data, filterTabs } from "@/lib/data";
import SiteCard from "./SiteCard";
import WebsiteFilter from "./WebsiteFilter";
import { SectionLabel, WithAccent, container } from "./ui";

const tabs = filterTabs.map((tab) => ({
  ...tab,
  count: tab.key === "all" ? data.projects.length : data.projects.filter((p) => p.category === tab.key).length,
}));

export default function Websites() {
  return (
    <section id="websites" aria-labelledby="websites-heading" className={`${container} scroll-mt-6 pt-16 pb-24`}>
      <SectionLabel n="04" className="mb-3.5">
        Websites
      </SectionLabel>
      <WebsiteFilter
        tabs={tabs}
        heading={
          <h2
            id="websites-heading"
            className="text-[clamp(36px,6vw,56px)] font-semibold leading-[1.05] tracking-[-2px]"
          >
            <WithAccent text="Click any site to visit it live" phrase="visit it live" />
          </h2>
        }
      >
        {data.projects.map((project) => (
          <li key={project.name} data-cat={project.category} className="cv-auto -m-2 p-2 [--cv-h:416px]">
            <SiteCard project={project} />
          </li>
        ))}
      </WebsiteFilter>
    </section>
  );
}
