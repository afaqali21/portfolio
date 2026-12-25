import { data } from "@/lib/data";
import { BrowserDots } from "./ui";

const city = data.location.split(",")[0];
const [years, websites] = data.stats;
// "years, since Oct 2022" -> "since Oct 2022"
const yearsNote = years.label.replace(/^years,?\s*/i, "");

// Stack on two lines, as in the design: first 4 items, then the rest.
const stackLines = [data.stack.slice(0, 4), data.stack.slice(4)];

function Cmd({ children }: { children: string }) {
  return (
    <p>
      <span className="text-faint" aria-hidden="true">
        ${" "}
      </span>
      {children}
    </p>
  );
}

export default function Terminal() {
  return (
    <div className="min-w-0 flex-[1_1_340px] overflow-hidden rounded-[18px] border border-chip-border bg-card shadow-[0_30px_80px_#000]">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3.5">
        <BrowserDots size={11} />
        <span className="ml-2.5 font-mono text-[13px] text-muted">~/afaq/stats</span>
      </div>
      <div className="flex flex-col gap-3.5 px-[22px] py-6 font-mono text-[15px] leading-normal">
        <Cmd>whoami</Cmd>
        <p className="text-text-soft">
          {data.title} · {city}
        </p>
        <Cmd>years --building-websites</Cmd>
        <p className="text-[30px] font-medium text-accent">
          {years.value} <span className="text-[15px] text-text-soft">{yearsNote}</span>
        </p>
        <Cmd>ls websites | wc -l</Cmd>
        <p className="text-[30px] font-medium text-accent">
          {websites.value} <span className="text-[15px] text-text-soft">websites built</span>
        </p>
        <Cmd>stack</Cmd>
        <p className="text-text-soft">
          {stackLines.map((line, i) => (
            <span key={i} className="block">
              {line.join(" · ")}
            </span>
          ))}
        </p>
      </div>
    </div>
  );
}
