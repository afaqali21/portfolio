import type { ReactNode } from "react";

export const container = "mx-auto w-full max-w-[1200px] px-6";

export const tag =
  "rounded-full border border-chip-border bg-chip px-2.5 py-[5px] font-mono text-xs text-text-soft";

/** "01 — Hello" style section label. */
export function SectionLabel({ n, children, className = "" }: { n: string; children: ReactNode; className?: string }) {
  return (
    <p className={`font-mono text-sm text-accent ${className}`}>
      {n} — {children}
    </p>
  );
}

/**
 * Renders `text`, wrapping the first occurrence of `phrase` in Instrument Serif italic.
 * Pass `accent` to also colour it with the accent colour.
 */
export function WithAccent({ text, phrase, accent = true }: { text: string; phrase: string; accent?: boolean }) {
  const i = text.indexOf(phrase);
  if (i === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <span className={`serif ${accent ? "text-accent" : ""}`}>{phrase}</span>
      {text.slice(i + phrase.length)}
    </>
  );
}

export function BrowserDots({ size = 10 }: { size?: number }) {
  return (
    <>
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          aria-hidden="true"
          className="shrink-0 rounded-full bg-dot"
          style={{ width: size, height: size }}
        />
      ))}
    </>
  );
}

export function NewTabHint() {
  return <span className="sr-only"> (opens in a new tab)</span>;
}
