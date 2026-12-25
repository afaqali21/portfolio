import { data } from "@/lib/data";
import { SectionLabel, WithAccent, container } from "./ui";

export default function Experience() {
  return (
    <>
      <section id="experience" aria-labelledby="experience-heading" className={`${container} scroll-mt-6 pt-[104px] pb-10`}>
        <SectionLabel n="02" className="mb-3.5">
          Experience
        </SectionLabel>
        <h2
          id="experience-heading"
          className="mb-12 text-[clamp(36px,6vw,56px)] font-semibold leading-[1.05] tracking-[-2px]"
        >
          <WithAccent text="Where I've been building" phrase="building" />
        </h2>
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] gap-5">
          {data.experience.map((item) => (
            <li
              key={`${item.role}-${item.dates}`}
              className={`flex flex-col gap-3.5 rounded-[24px] border bg-card p-8 ${
                item.current ? "border-accent" : "border-line"
              }`}
            >
              <span
                className={`self-start rounded-full px-3 py-1.5 font-mono text-[13px] ${
                  item.current ? "bg-accent text-bg" : "bg-chip text-text-soft"
                }`}
              >
                {item.current ? `Now · ${item.dates}` : item.dates}
              </span>
              <h3 className="text-[28px] font-semibold leading-tight">{item.role}</h3>
              <p className="text-[17px] text-text-soft">
                {item.company}
                {item.tech ? ` · ${item.tech}` : ""}
              </p>
              {item.description && <p className="text-base leading-[1.65] text-muted">{item.description}</p>}
            </li>
          ))}
        </ul>
      </section>

      <section aria-label="Stats" className={`${container} py-10`}>
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[24px] border border-line bg-line sm:grid-cols-3 lg:grid-cols-5">
          {data.stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`flex flex-col-reverse bg-bg p-6 md:p-8 ${
                i === 0 ? "col-span-2 sm:col-span-1" : ""
              }`}
            >
              <dt className="text-base text-muted">{stat.label}</dt>
              <dd className={`text-[48px] font-semibold tracking-[-2px] md:text-[64px] ${i === 0 ? "text-accent" : ""}`}>
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
