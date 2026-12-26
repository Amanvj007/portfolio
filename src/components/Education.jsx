import { portfolioData } from "@/data/portfolio";
import Reveal from "./Reveal";
import { GraduationCapIcon, SparklesIcon } from "./Icons";

export default function Education() {
  return (
    <section id="education" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
            05. Education &amp; Achievements
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Academic background &amp; growth
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Education list */}
          <div className="space-y-5 lg:col-span-7">
            {portfolioData.education.map((edu, idx) => (
              <Reveal key={edu.institution} delayMs={idx * 80}>
                <article className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-emerald-500/40 hover:shadow-md dark:border-slate-800 dark:bg-[#0d1322] dark:hover:border-emerald-400/40">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-400">
                        <GraduationCapIcon className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                          {edu.shortLabel}
                        </span>
                        <h3 className="mt-0.5 text-lg font-bold text-slate-900 dark:text-white">
                          {edu.degree}
                        </h3>
                        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                          {edu.institution}
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex w-fit shrink-0 items-center rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
                      {edu.period}
                    </span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Achievements card */}
          <div className="lg:col-span-5">
            <Reveal delayMs={140} className="h-full">
              <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-gradient-to-br from-emerald-500/8 via-white to-sky-500/8 p-6 dark:border-slate-800 dark:from-emerald-500/10 dark:via-[#0d1322] dark:to-sky-500/10">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-500/15 text-sky-600 dark:bg-sky-400/15 dark:text-sky-300">
                    <SparklesIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      Achievements &amp; Focus
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Continuous learning mindset
                    </p>
                  </div>
                </div>

                <ul className="mt-6 space-y-3.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {portfolioData.achievements.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500 dark:bg-sky-400"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
