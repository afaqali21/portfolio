import Image from "next/image";
import { data } from "@/lib/data";
import { NewTabHint, SectionLabel, WithAccent, container, tag } from "./ui";

const subLabel = "font-mono text-xs text-accent";

export default function CaseStudies() {
  return (
    <section id="case-studies" aria-labelledby="cases-heading" className={`${container} pb-[104px]`}>
      <SectionLabel n="05" className="mb-3.5">
        Case studies
      </SectionLabel>
      <h2
        id="cases-heading"
        className="mb-10 text-balance text-[clamp(32px,4vw,48px)] font-semibold leading-[1.1] tracking-[-0.03em]"
      >
        <WithAccent text="Two builds, up close" phrase="up close" accent={false} />
      </h2>
      <div className="flex flex-col gap-6">
        {data.caseStudies.map((c) => {
          const isApp = data.projects.find((p) => p.url === c.url)?.category === "app";
          const cta = isApp ? "Open app ↗" : "Visit site ↗";
          return (
            <article
              key={c.name}
              className="cv-auto [--cv-h:900px] min-[928px]:[--cv-h:620px] grid grid-cols-1 overflow-hidden rounded-[20px] min-[928px]:grid-cols-2 border border-line bg-card"
            >
              <a
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block min-h-[320px] overflow-hidden focus-visible:outline-offset-[-4px] border-b border-line bg-card-deep pt-7 pl-7 min-[928px]:border-r min-[928px]:border-b-0"
              >
                <div className="relative h-full min-h-[292px] overflow-hidden rounded-tl-[10px] border-t border-l border-chip-border">
                  <Image
                    src={c.image}
                    alt={`Homepage of the ${c.name} website`}
                    fill
                    sizes="(min-width: 1200px) 576px, (min-width: 928px) 50vw, 100vw"
                    className="object-cover object-left-top"
                  />
                </div>
                <NewTabHint />
              </a>
              <div className="flex flex-col gap-[22px] px-6 pt-8 pb-7 md:px-9 md:pt-9 md:pb-8">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.04em] text-muted">{c.kind}</p>
                  <h3 className="mt-2 text-[30px] font-semibold tracking-[-0.02em]">{c.name}</h3>
                </div>
                <div>
                  <h4 className={`${subLabel} mb-1.5`}>The need</h4>
                  <p className="text-pretty text-base leading-[1.6] text-text-soft">{c.need}</p>
                </div>
                <div>
                  <h4 className={`${subLabel} mb-2`}>What I built</h4>
                  <ul className="flex flex-col gap-[7px]">
                    {c.built.map((b) => (
                      <li key={b} className="relative pl-[18px] text-[15px] leading-[1.5] text-text-soft">
                        <span aria-hidden="true" className="absolute left-0 text-accent">
                          →
                        </span>
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className={`${subLabel} mb-1.5`}>The result</h4>
                  <p className="text-pretty text-base leading-[1.6] text-text">{c.result}</p>
                </div>
                <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-1.5">
                  <ul className="flex flex-wrap gap-1.5" aria-label="Stack">
                    {c.stack.map((t) => (
                      <li key={t} className={tag}>
                        {t}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={c.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-auto py-2 text-[15px] font-medium text-accent no-underline transition-colors hover:text-accent-hover"
                  >
                    {cta}
                    <NewTabHint />
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
