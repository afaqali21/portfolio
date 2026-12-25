import { data } from "@/lib/data";
import Nav from "./Nav";
import Terminal from "./Terminal";
import { SectionLabel, WithAccent, container } from "./ui";

// "I'm Afaq. I build the web you click on." -> two lines, "web" in serif italic.
const ACCENT_WORD = "web";
const splitAt = data.intro.indexOf(". ");
const introLines =
  splitAt === -1 ? [data.intro] : [data.intro.slice(0, splitAt + 1), data.intro.slice(splitAt + 2)];

export default function Hero() {
  return (
    <header id="top" className="gridbg border-b border-line-soft">
      <div className={`${container} pt-7 pb-20 md:pb-24`}>
        <Nav />
        <div className="flex flex-wrap items-center gap-14">
          <div className="flex min-w-0 flex-[999_1_520px] flex-col gap-7">
            <SectionLabel n="01">Hello</SectionLabel>
            <h1 className="text-[clamp(44px,9vw,84px)] font-semibold leading-[0.98] tracking-[-2px] md:tracking-[-3.5px]">
              {introLines.map((line, i) => (
                <span key={i} className="block">
                  <WithAccent text={line} phrase={ACCENT_WORD} />
                </span>
              ))}
            </h1>
            <p className="max-w-[560px] text-lg leading-[1.6] text-muted md:text-xl">{data.introText}</p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#websites"
                className="rounded-full bg-text px-[26px] py-[15px] text-base font-semibold text-bg no-underline transition-colors hover:bg-white/85"
              >
                Open my websites ↓
              </a>
              <a
                href={`mailto:${data.email}`}
                className="rounded-full border border-button-border bg-card px-6 py-3.5 text-base text-text no-underline transition-colors hover:border-[#4a4a55]"
              >
                {data.email}
              </a>
              <a
                href={data.cv}
                download="Afaq-Ali-CV.pdf"
                className="rounded-full border border-accent px-6 py-3.5 text-base font-medium text-accent no-underline transition-colors hover:bg-accent/10"
              >
                Download CV ↓
              </a>
            </div>
          </div>
          <Terminal />
        </div>
      </div>
    </header>
  );
}
