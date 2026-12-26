import { portfolioData } from "@/data/portfolio";
import Reveal from "./Reveal";
import { BriefcaseIcon } from "./Icons";

export default function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
            03. Experience
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Where I&apos;ve contributed
          </h2>
        </Reveal>

        <div className="relative mt-12 space-y-8 pl-6 before:absolute before:top-2 before:bottom-2 before:left-[9px] before:w-px before:bg-slate-200 sm:pl-10 sm:before:left-[13px] dark:before:bg-slate-800">
          {portfolioData.experiences.map((exp, idx) => (
            <Reveal key={`${exp.company}-${exp.period}`} delayMs={idx * 100}>
              <article className="relative rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-emerald-500/40 hover:shadow-lg hover:shadow-slate-900/5 sm:p-7 dark:border-slate-800 dark:bg-[#0d1322] dark:hover:border-emerald-400/40 dark:hover:shadow-black/30">
                {/* Timeline dot */}
                <span
                  aria-hidden="true"
                  className="absolute top-7 -left-[25px] flex h-5 w-5 items-center justify-center rounded-full border-2 border-emerald-500 bg-slate-50 sm:-left-[37px] dark:border-emerald-400 dark:bg-[#090d16]"
                >
                  <span className="h-2 w-2 rounded-full bg-emerald-500 dark:bg-emerald-400" />
                </span>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 sm:flex dark:bg-emerald-400/10 dark:text-emerald-400">
                      <BriefcaseIcon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                        {exp.role}
                      </h3>
                      <p className="mt-0.5 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                        {exp.company}
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex w-fit items-center rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
                    {exp.period}
                  </span>
                </div>

                <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-slate-600 sm:text-[15px] dark:text-slate-300">
                  {exp.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500 dark:bg-emerald-400"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
