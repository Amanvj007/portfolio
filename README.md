# Aman Vijay — Developer Portfolio

A modern, responsive developer portfolio built with **Next.js 16**, **React 19**, **JavaScript**, **HTML**, and **Tailwind CSS v4**.

## Screenshots

### Hero Section (Dark Mode)
![Hero Section](./screenshots/hero-dark.png)

### Technical Skills
![Technical Skills](./screenshots/skills-dark.png)

### Featured Projects
![Featured Projects](./screenshots/projects-dark.png)

## Quick Start

```bash
git clone https://github.com/Amanvj007/portfolio.git
cd portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build for Production

```bash
npm run build
npm start
```

## Customization

All personal information lives in a single file: **`src/data/portfolio.js`**.

- **Resume PDF:** Stored at `public/Aman-Vijay-Resume.pdf` (linked to the **Download Resume** button).
- **Profile Photo:** Stored at `public/aman-vijay.jpg`.
- **Social Links:** GitHub and LinkedIn URLs configured in `socials` inside `src/data/portfolio.js`.
- **Email:** Uses Gmail Compose links (`getGmailComposeUrl()`) instead of `mailto:` so messages open directly in Gmail.

## Features

- Dark & Light theme toggle button (`Light` / `Dark`) with `localStorage` persistence and zero-flash initialization
- Responsive mobile drawer navigation with active section indicator
- Framed profile portrait + interactive `aman.config.js` code card in Hero
- One-click **Download Resume** button (`public/Aman-Vijay-Resume.pdf`)
- Filterable Technical Skills (**Node.js**, **Express.js**, Next.js, React.js, FastAPI, Python, Java, MySQL, LangChain)
- Experience timeline (Fireflys Techno & DOTSQUARES)
- Filterable Projects showcase with verified GitHub repository links
- Education & Achievements section
- Direct contact cards with 1-click Copy Email + validated contact form (opens pre-filled Gmail compose)
