"use client";

import { useState } from "react";
import { portfolioData } from "@/data/portfolio";
import Reveal from "./Reveal";
import { CodeIcon } from "./Icons";

const filters = [
  "All",
  "Frontend",
  "Backend",
  "Languages",
  "Database",
  "AI & Exploring",
];

export default function Skills() {
  const [activeFilter, setActiveFilter] = useState("All");

  const visibleGroups =
    activeFilter === "All"
      ? portfolioData.skillGroups
      : portfolioData.skillGroups.filter((group) => group.category === activeFilter);

  return (
    <section
      id="skills"
      className="border-y border-slate-200/70 bg-white/60 py-20 sm:py-24 dark:border-slate-800/70 dark:bg-slate-900/30"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                02. Technical Skills
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                Tools &amp; technologies I work with
              </h2>
            </div>

            {/* Category filter tabs */}
            <div
              role="tablist"
              aria-label="Filter skills by category"
              className="flex flex-wrap gap-2"
            >
              {filters.map((filter) => {
                const active = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveFilter(filter)}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                      active
                        ? "bg-emerald-600 text-white shadow-sm shadow-emerald-600/20 dark:bg-emerald-500 dark:text-slate-950"
                        : "border border-slate-200 bg-white text-slate-600 hover:border-emerald-500/50 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-emerald-400/50 dark:hover:text-slate-100"
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleGroups.map((group, idx) => (
            <Reveal key={group.category} delayMs={idx * 60}>
              <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-emerald-500/40 hover:shadow-lg hover:shadow-slate-900/5 dark:border-slate-800 dark:bg-[#0d1322] dark:hover:border-emerald-400/40 dark:hover:shadow-black/30">
                <div className="flex items-center justify-between gap-3">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-400">
                    <CodeIcon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-xs text-slate-400 dark:text-slate-500">
                    {group.items.length} skills
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
                  {group.category}
                </h3>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  {group.description}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <li
                      key={skill.name}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                      title={skill.note}
                    >
                      <span>{skill.name}</span>
                      {skill.note && (
                        <span className="text-[10px] text-slate-400 dark:text-slate-500">
                          · {skill.note}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
