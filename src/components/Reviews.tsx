import { data } from "@/lib/data";
import { SectionLabel, WithAccent, container } from "./ui";

export default function Reviews() {
  return (
    <section id="reviews" aria-labelledby="reviews-heading" className={`${container} pb-24`}>
      <SectionLabel n="06" className="mb-3.5">
        Kind words
      </SectionLabel>
      <h2
        id="reviews-heading"
        className="mb-10 text-balance text-[clamp(32px,4vw,48px)] font-semibold leading-[1.1] tracking-[-0.03em]"
      >
        <WithAccent text="What people say" phrase="say" accent={false} />
      </h2>
      <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-4">
        {data.reviews.map((r, i) => (
          <li key={i} className="cv-auto flex [--cv-h:240px]">
            <figure className="flex w-full flex-col gap-[22px] rounded-2xl border border-line bg-card p-[26px]">
              <blockquote className="text-pretty text-lg leading-[1.5] text-text">
                <span aria-hidden="true" className="serif mr-1 align-[-10px] text-[36px] leading-[0] text-accent">
                  “
                </span>
                {r.quote}
              </blockquote>
              <figcaption className="mt-auto border-t border-line pt-4">
                <span className="block text-[15px] font-semibold text-text">{r.name}</span>
                <span className="mt-1 block font-mono text-xs text-muted">{r.role}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
