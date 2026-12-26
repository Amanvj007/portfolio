export const portfolioData = {
  name: "Aman Vijay",
  initials: "AV",
  role: "Full-Stack & Frontend Developer",
  tagline: "MCA Graduate · React, Next.js, Node.js & Express.js",
  availability: "Open to Software & Web Developer Roles",
  location: "Tonk, Rajasthan, India",
  phone: "+91-9462870464",
  email: "amanvijay94@gmail.com",
  photo: "/aman-vijay.jpg",
  resumeUrl: "/Aman-Vijay-Resume.pdf",
  socials: {
    github: "https://github.com/Amanvj007",
    linkedin: "https://www.linkedin.com/in/aman-vijay-ab94a320b",
  },
  summary:
    "MCA graduate with a strong foundation in Python, Java, HTML, CSS, JavaScript, and React.js. Hands-on experience building responsive web applications, RESTful APIs, and academic projects using modern frameworks like Node.js, Express.js, Next.js, Flask, and FastAPI. Exploring GenAI and LLM-powered applications using LangChain. Passionate about Frontend and Backend Development, eager to learn new technologies, and committed to building efficient, scalable software solutions.",
  shortIntro:
    "I build responsive, clean web applications and RESTful APIs using React.js, Next.js, Node.js, Express.js, and FastAPI — currently exploring GenAI & LLM-powered apps with LangChain.",
  highlights: [
    { value: "MCA", label: "Postgraduate (2025)", sub: "JECRC University" },
    { value: "2", label: "Developer Internships", sub: "Fireflys Techno & Dotsquares" },
    { value: "95%", label: "Cross-Browser Usability", sub: "Tested across major platforms" },
    { value: "Full-Stack", label: "Modern Web Focus", sub: "React · Next.js · Node · Express" },
  ],
  skillGroups: [
    {
      category: "Frontend",
      description: "Responsive UI, reusable components, and state management.",
      items: [
        { name: "React.js", note: "Components & Hooks" },
        { name: "Next.js", note: "App Router & SSR" },
        { name: "JavaScript", note: "ES6+ & Async" },
        { name: "HTML5", note: "Semantic Markup" },
        { name: "CSS3", note: "Responsive Layouts" },
        { name: "Redux Toolkit", note: "State Management" },
      ],
    },
    {
      category: "Backend",
      description: "RESTful APIs, server-side logic, and scalable architectures.",
      items: [
        { name: "Node.js", note: "Runtime & APIs" },
        { name: "Express.js", note: "REST Backend" },
        { name: "Next.js", note: "API Routes" },
        { name: "FastAPI", note: "Python APIs" },
        { name: "Flask", note: "Web Services" },
        { name: "RESTful APIs", note: "Integration & Design" },
      ],
    },
    {
      category: "Languages",
      description: "Core programming languages and OOP fundamentals.",
      items: [
        { name: "Python", note: "APIs & Scripting" },
        { name: "Java", note: "OOP, Swing & JDBC" },
        { name: "JavaScript", note: "Full-Stack Web" },
      ],
    },
    {
      category: "Database",
      description: "Relational data modeling, queries, and real-time CRUD.",
      items: [
        { name: "MySQL", note: "Relational DB" },
        { name: "JDBC", note: "Java DB Connectivity" },
      ],
    },
    {
      category: "AI & Exploring",
      description: "Currently expanding into intelligent software solutions.",
      items: [
        { name: "GenAI", note: "Exploring" },
        { name: "LLM Applications", note: "Building Concepts" },
        { name: "LangChain", note: "Workflows" },
      ],
    },
  ],
  experiences: [
    {
      role: "Frontend Developer Intern",
      company: "Fireflys Techno",
      period: "Jan 2025 – May 2025",
      highlights: [
        "Developed responsive web pages using HTML, CSS, JavaScript, and React.js.",
        "Collaborated with the development team to implement UI components and improve user experience.",
        "Debugged and resolved frontend issues to enhance application performance.",
        "Wrote clean, reusable, and maintainable code following industry best practices.",
        "Participated in the maintenance and enhancement of ongoing web applications.",
      ],
      tags: ["HTML", "CSS", "JavaScript", "React.js", "UI/UX"],
    },
    {
      role: "Java Developer Intern",
      company: "DOTSQUARES",
      period: "Aug 2023 – Oct 2023",
      highlights: [
        "Worked with Java AWT and Swing to design and develop UI, improving application performance and user experience.",
        "Performed extensive cross-browser testing across major platforms, ensuring seamless functionality and consistent design for diverse user bases, achieving 95% usability across devices.",
        "Collaborated effectively with a team of developers, adhering to Agile methodologies to deliver projects on time.",
      ],
      tags: ["Java", "AWT", "Swing", "Testing", "Agile"],
    },
  ],
  projects: [
    {
      title: "Food Delivery Website",
      category: "Web",
      subtitle: "Responsive E-Commerce Web App",
      description:
        "A clean, responsive food ordering application built with React.js and Vite, featuring fast search, category filters, and smooth Redux-powered cart operations.",
      highlights: [
        "Developed a responsive Food Delivery web application using React.js and Vite.",
        "Implemented food search, category filtering, and shopping cart functionality.",
        "Managed application state using Redux Toolkit for efficient cart operations.",
        "Built reusable React components with a clean and responsive user interface.",
      ],
      tech: ["React.js", "Vite", "Redux Toolkit", "Tailwind CSS"],
      githubUrl: "https://github.com/Amanvj007/Food-Delivery-Website",
      accent: "emerald",
    },
    {
      title: "Employee Detail Management System",
      category: "Desktop",
      subtitle: "Java Swing & MySQL CRUD App",
      description:
        "A modular desktop management system connecting a Java Swing interface directly to a MySQL database via JDBC for reliable, real-time employee record management.",
      highlights: [
        "Developed desktop application using Java Swing and MySQL.",
        "Implemented CRUD operations using JDBC.",
        "Applied OOP concepts for modular code structure.",
        "Connected UI with database for real-time data handling.",
      ],
      tech: ["Java", "Java Swing", "MySQL", "JDBC", "OOP"],
      githubUrl: "https://github.com/Amanvj007/Employee-Detail-Management-System",
      accent: "sky",
    },
  ],
  education: [
    {
      degree: "Master of Computer Applications (MCA)",
      institution: "JECRC University",
      period: "Sep 2023 – June 2025",
      shortLabel: "Postgraduate",
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "St Wilfred PG College (Rajasthan University)",
      period: "Sep 2020 – June 2023",
      shortLabel: "Undergraduate",
    },
  ],
  achievements: [
    "Participated in coding competitions and technical events.",
    "Active learner in programming, full-stack web development, and modern backend frameworks.",
    "Exploring practical GenAI and LLM-powered application workflows using LangChain.",
  ],
};

export function getGmailComposeUrl({
  to = portfolioData.email,
  subject = "",
  body = "",
} = {}) {
  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to,
  });
  if (subject) params.set("su", subject);
  if (body) params.set("body", body);
  return `https://mail.google.com/mail/?${params.toString()}`;
}
