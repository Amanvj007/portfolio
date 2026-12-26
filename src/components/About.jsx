import { portfolioData } from "@/data/portfolio";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                01. About Me
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                Turning ideas into clean, scalable web software.
              </h2>
            </div>

            <div className="lg:col-span-7">
              <p className="text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
                {portfolioData.summary}
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {portfolioData.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-emerald-500/40 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-emerald-400/40"
                  >
                    <p className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                      {item.value}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                      {item.sub}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
