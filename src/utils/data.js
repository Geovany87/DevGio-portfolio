// Facts that are the same in every language: links, files, years, tools.
// The words for each language live in src/content/en.js and src/content/es.js, keyed by the slugs and keys below.

export const profile = {
  name: "Geovany Cardoza Vélez",
  city: "Philadelphia, Pennsylvania",
  email: "devgio2026@gmail.com",
  // Second address, shown on the resume only.
  personalEmail: "yovapr87@gmail.com",
  github: "https://github.com/Geovany87",
  linkedin: "https://www.linkedin.com/in/geovany-cardoza-b4b251317",
  facebook: "https://www.facebook.com/devgio.web", // the DevGio business Page
  photo: "/images/geovany.jpg", // used for search engines and link previews
  photo480: "/images/geovany-480.webp",
  photo960: "/images/geovany-960.webp",
  resume: "/Geovany-Cardoza-Resume.pdf",
};

// Each project: `image` is the base name of two WebP files (-720 and -1280 wide).
// `forClient: true` marks work for a paying business; the home page features those.
export const projects = [
  {
    slug: "maris",
    forClient: true,
    stack: ["Next.js 16", "React 19", "Vercel Blob", "PWA", "CSS Grid"],
    live: "https://www.marisnailstudio.com/",
    repo: "https://github.com/Geovany87/marisstudio",
    image: "/images/maris-poster",
    media: [
      { key: "admin", src: "/videos/maris-walkthrough.mp4", ratio: "2 / 1", poster: "/images/maris-poster-1280.webp", shape: "wide" },
      { key: "phone", src: "/videos/maris-scroll.mp4", poster: "/images/maris-mobile.webp", shape: "tall" },
    ],
  },
  {
    slug: "blooming",
    forClient: true,
    stack: ["Next.js 16", "React 19", "Vercel Blob", "JSON-LD", "PWA"],
    live: "https://blooming-grace-site.vercel.app/",
    repo: "https://github.com/Geovany87/blooming-grace-site",
    image: "/images/blooming-desktop",
    media: [
      { key: "phone", src: "/videos/blooming-scroll.mp4", poster: "/images/blooming-mobile.webp", shape: "tall" },
    ],
  },
  {
    slug: "blessed",
    forClient: true,
    stack: ["Next.js 16", "React 19", "Three.js", "GSAP", "Paper.js", "Vercel Blob", "PWA"],
    live: "https://blessed-bakes-site.vercel.app/",
    repo: "https://github.com/Geovany87/blessed-bakes-site",
    image: "/images/blessed-desktop",
    media: [
      { key: "laptop", src: "/videos/blessed-walkthrough.mp4", ratio: "16 / 10", poster: "/images/blessed-desktop-1280.webp", shape: "wide" },
      { key: "phone", src: "/videos/blessed-scroll.mp4", poster: "/images/blessed-mobile.webp", shape: "tall" },
    ],
  },
  {
    slug: "devgio-agentkit",
    openSource: true,
    stack: ["Claude Code plugins", "Agent Skills", "Node.js", "Python", "GitHub Actions"],
    live: "https://github.com/Geovany87/devgio-agentkit#install",
    repo: "https://github.com/Geovany87/devgio-agentkit",
    image: "/images/devgio-agentkit",
    media: [],
  },
  {
    slug: "portfolio",
    stack: ["React 19", "Vite", "React Router", "Three.js", "Motion"],
    live: "/",
    repo: "https://github.com/Geovany87/DevGio-portfolio",
    image: "/images/portfolio-desktop",
    media: [],
  },
];

// `kind` is "certification" (an exam) or "training" (a completed program). `verify` is an optional
// link to the official record; paste it in when you have it.
export const certifications = [
  { key: "penn", kind: "training", badge: "</>", year: "2020", url: "https://lps.upenn.edu", verify: "" },
  { key: "udemy", kind: "training", badge: "47h", year: "2020", url: "https://www.udemy.com", verify: "https://www.udemy.com/certificate/UC-c31b4994-3478-4f49-8f25-f9ade037f53d/" },
  { key: "aplus", kind: "certification", badge: "A+", year: "2021", url: "https://www.comptia.org/certifications/a", verify: "" },
];

