import { data } from "@/lib/data";
import { SectionLabel, WithAccent, container } from "./ui";

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className={`${container} pt-16 pb-6`}>
      <SectionLabel n="03" className="mb-3.5">
        Services
      </SectionLabel>
      <h2
        id="services-heading"
        className="mb-10 text-balance text-[clamp(32px,4vw,48px)] font-semibold leading-[1.1] tracking-[-0.03em]"
      >
        <WithAccent text="What I can build for you" phrase="build for you" accent={false} />
      </h2>
      <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] gap-4">
        {data.services.map((service, i) => (
          <li key={service.title} className="cv-auto [--cv-h:220px] flex flex-col gap-3 rounded-2xl border border-line bg-card p-7">
            <p className="font-mono text-[13px] text-accent">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="text-[22px] font-semibold tracking-[-0.01em]">{service.title}</h3>
            <p className="text-pretty text-base leading-[1.6] text-muted">{service.text}</p>
            <p className="mt-auto pt-2 font-mono text-xs text-faint">{service.tech}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
