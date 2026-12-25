"use client";

import { useState, type ReactNode } from "react";
import type { ProjectCategory } from "@/types";

type Filter = "all" | ProjectCategory;
type Tab = { key: Filter; label: string; count: number };

/**
 * Only the tabs are client-side. The cards are server-rendered `children`
 * (each <li> carries data-cat) and are hidden with CSS, so they aren't re-rendered on click.
 */
export default function WebsiteFilter({
  heading,
  tabs,
  children,
}: {
  heading: ReactNode;
  tabs: Tab[];
  children: ReactNode;
}) {
  const [filter, setFilter] = useState<Filter>("all");

  return (
    <>
      <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
        {heading}
        <div role="group" aria-label="Filter websites" className="flex flex-wrap gap-2">
          {tabs.map((tab) => {
            const on = tab.key === filter;
            return (
              <button
                key={tab.key}
                type="button"
                aria-pressed={on}
                aria-controls="websites-grid"
                onClick={() => setFilter(tab.key)}
                className={`cursor-pointer rounded-full border px-[18px] py-3 font-mono text-sm transition-colors ${
                  on
                    ? "border-text bg-text text-bg"
                    : "border-button-border bg-transparent text-text-soft hover:border-[#4a4a55] hover:text-text"
                }`}
              >
                {tab.label} {tab.count}
              </button>
            );
          })}
        </div>
      </div>
      {filter !== "all" && <style>{`#websites-grid > li:not([data-cat="${filter}"]){display:none}`}</style>}
      <ul id="websites-grid" className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,340px),1fr))] gap-5">
        {children}
      </ul>
    </>
  );
}
