"use client";

import { useState } from "react";
import { getGmailComposeUrl, portfolioData } from "@/data/portfolio";
import Reveal from "./Reveal";
import {
  CheckIcon,
  CopyIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  SendIcon,
} from "./Icons";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const hasLinkedIn = Boolean(portfolioData.socials.linkedin.trim());
  const gmailUrl = getGmailComposeUrl();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const composeUrl = getGmailComposeUrl({
      subject: `Portfolio Inquiry from ${name.trim() || "Visitor"}`,
      body: `Hi ${portfolioData.name},\n\n${message.trim()}\n\nFrom: ${name.trim()}\nEmail: ${email.trim()}`,
    });
    window.open(composeUrl, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="border-t border-slate-200/70 bg-white/60 py-20 sm:py-24 dark:border-slate-800/70 dark:bg-slate-900/30"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
            06. Contact
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Let&apos;s build something together
          </h2>
          <p className="mt-3 max-w-2xl text-base text-slate-600 dark:text-slate-400">
            I&apos;m actively looking for Frontend, Backend, or Full-Stack Developer
            opportunities. Feel free to reach out for roles, internships, or collaborations!
          </p>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Contact details */}
          <div className="space-y-4 lg:col-span-5">
            <Reveal delayMs={60}>
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0d1322]">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-400">
                    <MailIcon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Email
                    </p>
                    <a
                      href={gmailUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block truncate text-sm font-semibold text-slate-900 hover:text-emerald-600 dark:text-white dark:hover:text-emerald-400"
                    >
                      {portfolioData.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-600 transition hover:border-emerald-500/60 hover:text-emerald-600 dark:border-slate-700 dark:text-slate-300 dark:hover:border-emerald-400/50 dark:hover:text-emerald-400"
                >
                  {copied ? (
                    <>
                      <CheckIcon className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <CopyIcon className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </Reveal>

            <Reveal delayMs={100}>
              <a
                href={`tel:${portfolioData.phone.replace(/[^+\d]/g, "")}`}
                className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-emerald-500/40 dark:border-slate-800 dark:bg-[#0d1322] dark:hover:border-emerald-400/40"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/10 text-sky-600 dark:bg-sky-400/10 dark:text-sky-400">
                  <PhoneIcon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Phone
                  </p>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    {portfolioData.phone}
                  </p>
                </div>
              </a>
            </Reveal>

            <Reveal delayMs={140}>
              <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0d1322]">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-400">
                  <MapPinIcon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Location
                  </p>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    {portfolioData.location}
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={180}>
              <div className="grid grid-cols-2 gap-3 pt-1">
                <a
                  href={portfolioData.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition hover:border-emerald-500/50 hover:text-emerald-600 dark:border-slate-800 dark:bg-[#0d1322] dark:text-slate-200 dark:hover:border-emerald-400/50 dark:hover:text-emerald-400"
                >
                  <GitHubIcon className="h-4 w-4" />
                  GitHub
                </a>
                {hasLinkedIn ? (
                  <a
                    href={portfolioData.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition hover:border-sky-500/50 hover:text-sky-600 dark:border-slate-800 dark:bg-[#0d1322] dark:text-slate-200 dark:hover:border-sky-400/50 dark:hover:text-sky-400"
                  >
                    <LinkedInIcon className="h-4 w-4" />
                    LinkedIn
                  </a>
                ) : (
                  <div
                    title="Add your LinkedIn URL in src/data/portfolio.js"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 bg-white/50 px-4 py-3 text-sm font-medium text-slate-400 dark:border-slate-700 dark:bg-[#0d1322]/50 dark:text-slate-500"
                  >
                    <LinkedInIcon className="h-4 w-4" />
                    LinkedIn soon
                  </div>
                )}
              </div>
            </Reveal>
          </div>

          {/* Contact form */}
          <div className="lg:col-span-7">
            <Reveal delayMs={100}>
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7 dark:border-slate-800 dark:bg-[#0d1322]"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Recruiter / Developer name"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:border-emerald-400 dark:focus:bg-slate-900"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:border-emerald-400 dark:focus:bg-slate-900"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Hi Aman, I saw your portfolio and would love to discuss an opportunity..."
                    className="mt-1.5 w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:border-emerald-400 dark:focus:bg-slate-900"
                  />
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="submit"
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-emerald-600/25 transition hover:bg-emerald-500 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
                  >
                    <SendIcon className="h-4 w-4" />
                    Send Message
                  </button>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Opens Gmail compose with your message pre-filled.
                  </p>
                </div>

                {submitted && (
                  <p
                    role="status"
                    className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-xs font-medium text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-300"
                  >
                    Gmail compose opened in a new tab! If pop-up was blocked,{" "}
                    <a
                      href={getGmailComposeUrl({
                        subject: `Portfolio Inquiry from ${name.trim() || "Visitor"}`,
                        body: `Hi ${portfolioData.name},\n\n${message.trim()}\n\nFrom: ${name.trim()}\nEmail: ${email.trim()}`,
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-2"
                    >
                      click here to open Gmail
                    </a>
                    .
                  </p>
                )}
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
