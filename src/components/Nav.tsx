import { data } from "@/lib/data";

const link = "text-muted no-underline transition-colors hover:text-text";

export default function Nav() {
  return (
    <nav
      aria-label="Main"
      className="mb-16 flex flex-wrap items-center justify-between gap-x-7 gap-y-3 font-mono text-sm text-muted md:mb-24"
    >
      <a href="#top" className="text-text no-underline">
        afaq.ali
      </a>
      <div className="flex flex-wrap gap-x-6 gap-y-2">
        <a href="#experience" className={link}>
          experience
        </a>
        <a href="#websites" className={link}>
          websites
        </a>
        <a href={data.cv} download="Afaq-Ali-CV.pdf" className={link}>
          cv ↓
        </a>
        <a href="#contact" className="text-accent no-underline transition-colors hover:text-accent-hover">
          contact →
        </a>
      </div>
    </nav>
  );
}
