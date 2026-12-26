"use client";

import { useState } from "react";
import { portfolioData } from "@/data/portfolio";
import Reveal from "./Reveal";
import {
  ArrowUpRightIcon,
  CheckIcon,
  CodeIcon,
  DesktopIcon,
  GitHubIcon,
} from "./Icons";

const filters = ["All", "Web", "Desktop"];

export default function Projects() {
  const [filter, setFilter] = useState("All");

  const visibleProjects =
    filter === "All"
      ? portfolioData.projects
      : portfolioData.projects.filter((project) => project.category === filter);

  return (
    <section
      id="projects"
      className="border-y border-slate-200/70 bg-white/60 py-20 sm:py-24 dark:border-slate-800/70 dark:bg-slate-900/30"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                04. Featured Projects
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                Things I&apos;ve built
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {filters.map((item) => {
                const active = filter === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setFilter(item)}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                      active
                        ? "bg-emerald-600 text-white shadow-sm shadow-emerald-600/20 dark:bg-emerald-500 dark:text-slate-950"
                        : "border border-slate-200 bg-white text-slate-600 hover:border-emerald-500/50 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-emerald-400/50 dark:hover:text-slate-100"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {visibleProjects.map((project, idx) => {
            const isEmerald = project.accent === "emerald";
            return (
              <Reveal key={project.title} delayMs={idx * 90}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:border-emerald-500/45 hover:shadow-xl hover:shadow-slate-900/5 dark:border-slate-800 dark:bg-[#0d1322] dark:hover:border-emerald-400/45 dark:hover:shadow-black/40">
                  {/* Top visual banner */}
                  <div
                    className={`relative flex items-center justify-between border-b border-slate-200/70 px-6 py-5 dark:border-slate-800/80 ${
                      isEmerald
                        ? "bg-gradient-to-br from-emerald-500/12 via-teal-500/5 to-transparent"
                        : "bg-gradient-to-br from-sky-500/12 via-cyan-500/5 to-transparent"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${
                          isEmerald
                            ? "bg-emerald-600/15 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300"
                            : "bg-sky-600/15 text-sky-700 dark:bg-sky-400/15 dark:text-sky-300"
                        }`}
                      >
                        {project.category === "Web" ? (
                          <CodeIcon className="h-5 w-5" />
                        ) : (
                          <DesktopIcon className="h-5 w-5" />
                        )}
                      </div>
                      <div>
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          {project.category} Project
                        </span>
                        <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
                          {project.subtitle}
                        </p>
                      </div>
                    </div>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} source code on GitHub`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200/80 bg-white/80 text-slate-700 transition hover:border-emerald-500/60 hover:text-emerald-600 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:border-emerald-400/60 dark:hover:text-emerald-400"
                    >
                      <GitHubIcon className="h-4 w-4" />
                    </a>
                  </div>

                  {/* Body */}
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-xl font-bold text-slate-900 transition group-hover:text-emerald-600 dark:text-white dark:group-hover:text-emerald-400">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {project.description}
                    </p>

                    <ul className="mt-5 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                      {project.highlights.map((point) => (
                        <li key={point} className="flex items-start gap-2">
                          <CheckIcon
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              isEmerald
                                ? "text-emerald-600 dark:text-emerald-400"
                                : "text-sky-600 dark:text-sky-400"
                            }`}
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech badges */}
                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Links */}
                    <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5 dark:border-slate-800/80">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-emerald-600 dark:bg-slate-800 dark:hover:bg-emerald-500 dark:hover:text-slate-950"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        Source Code
                      </a>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-emerald-500/60 hover:text-emerald-600 dark:border-slate-700 dark:text-slate-300 dark:hover:border-emerald-400/60 dark:hover:text-emerald-400"
                        >
                          Live Demo
                          <ArrowUpRightIcon className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* More repos CTA */}
        <Reveal delayMs={150}>
          <div className="mt-10 flex justify-center">
            <a
              href={portfolioData.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-emerald-500/60 hover:text-emerald-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-emerald-400/50 dark:hover:text-emerald-400"
            >
              <GitHubIcon className="h-4 w-4" />
              Explore more repositories on GitHub
              <ArrowUpRightIcon className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
