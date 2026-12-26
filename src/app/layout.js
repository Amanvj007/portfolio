import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { portfolioData } from "@/data/portfolio";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata = {
  title: `${portfolioData.name} | ${portfolioData.role}`,
  description: portfolioData.shortIntro,
  keywords: [
    "Aman Vijay",
    "Portfolio",
    "Full-Stack Developer",
    "Frontend Developer",
    "React.js",
    "Next.js",
    "Node.js",
    "Express.js",
    "FastAPI",
    "Python",
    "Java",
    "MySQL",
    "MCA Graduate",
  ],
  authors: [{ name: portfolioData.name }],
  openGraph: {
    title: `${portfolioData.name} — ${portfolioData.role}`,
    description: portfolioData.shortIntro,
    type: "website",
  },
};

const themeInitScript = `
  (function() {
    try {
      var stored = localStorage.getItem('theme');
      var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      var shouldDark = stored ? stored === 'dark' : prefersDark !== false;
      if (shouldDark) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    } catch (e) {
      document.documentElement.classList.add('dark');
    }
  })();
`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} dark`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 selection:bg-emerald-500/25 selection:text-emerald-900 dark:bg-[#090d16] dark:text-slate-100 dark:selection:bg-emerald-400/25 dark:selection:text-emerald-100">
        {children}
      </body>
    </html>
  );
}
