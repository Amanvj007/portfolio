import Image from "next/image";
import { getGmailComposeUrl, portfolioData } from "@/data/portfolio";
import {
  ArrowUpRightIcon,
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
} from "./Icons";

export default function Hero() {
  const gmailUrl = getGmailComposeUrl();

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200/70 pt-14 pb-20 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28 dark:border-slate-800/70"
    >
      {/* Subtle background grid & glows */}
      <div
        aria-hidden="true"
        className="bg-grid pointer-events-none absolute inset-0 opacity-80 [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-80 w-80 rounded-full bg-emerald-500/15 blur-3xl dark:bg-emerald-500/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-10 h-64 w-64 rounded-full bg-sky-500/15 blur-3xl dark:bg-sky-500/10"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left copy */}
        <div className="lg:col-span-7">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-700 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600 dark:bg-emerald-400" />
            </span>
            {portfolioData.availability}
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
            Hi, I&apos;m{" "}
            <span className="bg-gradient-to-r from-emerald-600 via-teal-500 to-sky-500 bg-clip-text text-transparent dark:from-emerald-400 dark:via-teal-300 dark:to-sky-400">
              {portfolioData.name}
            </span>
          </h1>

          <p className="mt-3 font-mono text-sm font-medium text-slate-600 sm:text-base dark:text-slate-300">
            {portfolioData.tagline}
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
            {portfolioData.shortIntro}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <MapPinIcon className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              {portfolioData.location}
            </span>
            <a
              href={gmailUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-emerald-600 dark:hover:text-emerald-400"
            >
              <MailIcon className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              {portfolioData.email}
            </a>
          </div>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-emerald-600/25 transition hover:-translate-y-0.5 hover:bg-emerald-500 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
            >
              View Projects
              <ArrowUpRightIcon className="h-4 w-4" />
            </a>
            <a
              href={portfolioData.resumeUrl}
              download
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:-translate-y-0.5 hover:border-emerald-500/60 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-emerald-400/50 dark:hover:text-emerald-300"
            >
              <DownloadIcon className="h-4 w-4" />
              Download Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-200/60 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white"
            >
              Contact Me
            </a>
          </div>

          {/* Social row */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Connect
            </span>
            <span className="h-px w-8 bg-slate-300 dark:bg-slate-700" />
            <a
              href={portfolioData.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition hover:border-emerald-500/60 hover:text-emerald-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-emerald-400/50 dark:hover:text-emerald-400"
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={portfolioData.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition hover:border-sky-500/60 hover:text-sky-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-sky-400/50 dark:hover:text-sky-400"
            >
              <LinkedInIcon className="h-4 w-4 text-sky-600 dark:text-sky-400" />
              LinkedIn
            </a>
            <a
              href={gmailUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Send email via Gmail"
              title="Open Gmail"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition hover:border-emerald-500/60 hover:text-emerald-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-emerald-400/50 dark:hover:text-emerald-400"
            >
              <MailIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Right column: Profile Photo + Developer Config Card */}
        <div className="lg:col-span-5">
          <div className="mx-auto max-w-sm space-y-4 lg:ml-auto lg:mr-0 lg:max-w-md">
            {/* Portrait photo frame */}
            <div className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-2 shadow-xl shadow-slate-900/10 dark:border-slate-800 dark:bg-[#0d1322] dark:shadow-black/40">
              <div className="relative aspect-[4/3.6] w-full overflow-hidden rounded-xl bg-slate-200 dark:bg-slate-800">
                <Image
                  src={portfolioData.photo}
                  alt={`${portfolioData.name} — ${portfolioData.role}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="object-cover object-[56%_22%] transition duration-500 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent"
                />
                <div className="absolute right-3 bottom-3 left-3 flex items-end justify-between gap-2 text-white">
                  <div>
                    <p className="text-sm font-bold leading-tight">
                      {portfolioData.name}
                    </p>
                    <p className="text-xs text-slate-200/90">
                      MCA Graduate · Full-Stack Dev
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/90 px-2.5 py-1 text-[10px] font-semibold text-slate-950 backdrop-blur-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-slate-950" />
                    Available
                  </span>
                </div>
              </div>
            </div>

            {/* Compact developer config card */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 shadow-lg shadow-slate-900/10 dark:border-slate-800 dark:bg-[#0d1322] dark:shadow-black/40">
              <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950/60 px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                </div>
                <span className="font-mono text-xs text-slate-400">aman.config.js</span>
                <span className="font-mono text-[10px] text-amber-300">JS</span>
              </div>

              <pre className="overflow-x-auto px-4 py-3.5 font-mono text-[12px] leading-relaxed text-slate-300">
                <code>
                  <span className="text-sky-400">const</span>{" "}
                  <span className="text-emerald-300">stack</span>{" "}
                  <span className="text-slate-400">=</span> {"{\n"}
                  {"  "}
                  <span className="text-slate-200">frontend</span>: [
                  <span className="text-amber-300">&quot;React.js&quot;</span>,{" "}
                  <span className="text-amber-300">&quot;Next.js&quot;</span>,{" "}
                  <span className="text-amber-300">&quot;Tailwind&quot;</span>],{"\n"}
                  {"  "}
                  <span className="text-slate-200">backend</span>: [
                  <span className="text-amber-300">&quot;Node.js&quot;</span>,{" "}
                  <span className="text-amber-300">&quot;Express.js&quot;</span>,{" "}
                  <span className="text-amber-300">&quot;FastAPI&quot;</span>],{"\n"}
                  {"  "}
                  <span className="text-slate-200">db</span>:{" "}
                  <span className="text-amber-300">&quot;MySQL&quot;</span>,{" "}
                  <span className="text-slate-200">exploring</span>:{" "}
                  <span className="text-sky-300">&quot;LangChain&quot;</span>,{"\n"}
                  {"};"}
                </code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
