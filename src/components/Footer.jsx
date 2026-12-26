import { portfolioData } from "@/data/portfolio";
import { ArrowUpIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/70 bg-slate-50 py-8 dark:border-slate-800/70 dark:bg-[#090d16]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 sm:flex-row sm:px-6 lg:px-8">
        <p className="text-center text-xs text-slate-500 sm:text-left dark:text-slate-400">
          © {new Date().getFullYear()} {portfolioData.name}. Built with Next.js,
          React &amp; Tailwind CSS.
        </p>

        <a
          href="#top"
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:border-emerald-500/50 hover:text-emerald-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-emerald-400/50 dark:hover:text-emerald-400"
        >
          Back to top
          <ArrowUpIcon className="h-3.5 w-3.5" />
        </a>
      </div>
    </footer>
  );
}
