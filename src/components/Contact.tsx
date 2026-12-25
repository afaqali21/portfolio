import { data, telHref } from "@/lib/data";
import { NewTabHint, SectionLabel, WithAccent, container } from "./ui";

const link = "text-text-soft underline-offset-4 transition-colors hover:text-accent-hover";

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className={`${container} scroll-mt-6 pb-[72px]`}>
      <div className="gridbg flex flex-col items-center gap-6 rounded-[32px] border border-line px-6 py-20 text-center md:px-8">
        <SectionLabel n="07">Contact</SectionLabel>
        <h2
          id="contact-heading"
          className="text-[clamp(40px,7vw,64px)] font-semibold leading-[1.02] tracking-[-1.5px] md:tracking-[-2.5px]"
        >
          <WithAccent text="Your website could be next." phrase="could be next." />
        </h2>
        <a
          href={`mailto:${data.email}`}
          className="max-w-full break-all rounded-full bg-text px-[30px] py-4 text-[17px] font-semibold text-bg no-underline transition-colors hover:bg-white/85 sm:break-normal"
        >
          {data.email}
        </a>
        <div className="flex flex-wrap justify-center gap-6 font-mono text-sm">
          <a href={data.linkedin} target="_blank" rel="noopener noreferrer" className={`${link} underline`}>
            linkedin ↗
            <NewTabHint />
          </a>
          <a href={data.github} target="_blank" rel="noopener noreferrer" className={`${link} underline`}>
            github ↗
            <NewTabHint />
          </a>
          <a href={telHref(data.phone)} className={`${link} underline`}>
            {data.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
