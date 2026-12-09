// All the words and links of the portfolio live here, so updating the site means editing one file.

export const profile = {
  name: "Geovany Cardoza",
  role: "Full stack developer and IT support",
  city: "Philadelphia, Pennsylvania",
  email: "devgio2026@gmail.com",
  github: "https://github.com/Geovany87",
  linkedin: "https://www.linkedin.com/in/geovany-cardoza-b4b251317",
  photo: "/images/geovany.jpg", // used for search engines and link previews
  photo400: "/images/geovany-400.webp",
  photo756: "/images/geovany-756.webp",
  resume: "/Geovany-Cardoza-Resume.pdf",
};

// Each project: `image` is the base name of two WebP files (-720 and -1280 wide). The image opens the live site, and the repo link opens its GitHub repository.
export const projects = [
  {
    slug: "maris",
    title: "Maris Nails Studio",
    status: "Live at marisnailstudio.com",
    summary:
      "A website, installable app and owner admin panel for a nail salon in Toa Baja, Puerto Rico. Clients see services, prices and recent work, then send a booking request that opens WhatsApp with every answer already written.",
    built: [
      "Admin panel where the owner edits prices, services, promotions, photos and policies, with changes live in seconds and no redeploy",
      "Content stored as one JSON file on Vercel Blob, with server-side validation and signed-cookie sign-in, no database",
      "Installable PWA with separate install steps for Android, iPhone and in-app browsers",
      "QR codes on printed flyers that bring people straight to the site",
    ],
    stack: ["Next.js 16", "React 19", "Vercel Blob", "PWA", "CSS Grid"],
    live: "https://www.marisnailstudio.com/",
    repo: "https://github.com/Geovany87/marisstudio",
    image: "/images/maris-poster",
    imageAlt: "Maris Nails Studio home page: the headline “Uñas hechas con calma y al detalle” next to a photo of a manicure",
    media: [
      {
        label: "Admin panel walkthrough",
        src: "/videos/maris-walkthrough.mp4",
        ratio: "2 / 1",
        poster: "/images/maris-poster-1280.webp",
        shape: "wide",
        note: "The owner signs in and edits the home page, business details, services and gallery.",
      },
      {
        label: "Phone scroll-through",
        src: "/videos/maris-scroll.mp4",
        poster: "/images/maris-mobile.webp",
        shape: "tall",
        note: "The live site at 390 px wide, with the booking bar fixed at the bottom.",
      },
    ],
  },
  {
    slug: "blooming",
    title: "Blooming Grace Studio",
    status: "Live on Vercel, custom domain coming soon",
    summary:
      "A mobile-first site for a hair, nail and beauty studio in Cabo Rojo, Puerto Rico. Clients filter services by category, see promotions and before-and-after photos, and send a consultation through WhatsApp before booking.",
    built: [
      "Services menu with category filters and optional prices, taken from the studio's booking page",
      "Consultation form that checks each field and opens WhatsApp with the message ready, storing no client data",
      "Seasonal specials that show and hide themselves by date, using Puerto Rico time",
      "Password-protected admin panel, incremental static regeneration and an installable app",
    ],
    stack: ["Next.js 16", "React 19", "Vercel Blob", "JSON-LD", "PWA"],
    live: "https://blooming-grace-site.vercel.app/",
    repo: "https://github.com/Geovany87/blooming-grace-site",
    image: "/images/blooming-desktop",
    imageAlt: "Blooming Grace Studio home page: gold headline on dark blue, beside a photo of the studio's sign",
    media: [
      {
        label: "Phone scroll-through",
        src: "/videos/blooming-scroll.mp4",
        poster: "/images/blooming-mobile.webp",
        shape: "tall",
        note: "The live site at 390 px wide: hero, services and promotions.",
      },
    ],
  },
  {
    slug: "blessed",
    title: "Blessed Bakes",
    status: "Live on Vercel, in English and Spanish",
    summary:
      "A bilingual website and installable app for a home treat maker in Philadelphia. Customers browse chocolate-covered strawberries, cakesicles and cake pops with prices, then send a complete order by WhatsApp or text instead of messaging back and forth on Instagram.",
    built: [
      "Three.js hero of a strawberry dipped in cream that tilts toward the mouse and turns as you scroll, driven by GSAP ScrollTrigger",
      "A 3D or Paper.js animation for each treat on the menu, loaded only near the screen and paused when it leaves",
      "English at / and Spanish at /es from one set of components, with an admin panel where the owner edits both languages",
      "Order form that writes the whole order for WhatsApp or SMS, storing nothing on the server",
    ],
    stack: ["Next.js 16", "React 19", "Three.js", "GSAP", "Paper.js", "Vercel Blob", "PWA"],
    live: "https://blessed-bakes-site.vercel.app/",
    repo: "https://github.com/Geovany87/blessed-bakes-site",
    image: "/images/blessed-desktop",
    imageAlt: "Blessed Bakes home page: the headline “Sweet treats for every craving” beside a 3D chocolate-dipped strawberry",
    media: [
      {
        label: "Laptop scroll-through",
        src: "/videos/blessed-walkthrough.mp4",
        ratio: "16 / 10",
        poster: "/images/blessed-desktop-1280.webp",
        shape: "wide",
        note: "The 3D hero turning with the scroll, then the menu with an animation for each treat.",
      },
      {
        label: "Phone scroll-through",
        src: "/videos/blessed-scroll.mp4",
        poster: "/images/blessed-mobile.webp",
        shape: "tall",
        note: "The live site at 390 px wide, with the quick order bar at the bottom.",
      },
    ],
  },
  {
    slug: "devgio-agentkit",
    title: "DevGio AgentKit",
    status: "Open source on GitHub, version 1.0.0, MIT license",
    openSource: true,
    summary:
      "A Claude Code plugin that works like a small studio of AI specialists: 26 agents for web apps, logos and brands, client quotes for Puerto Rico and the US mainland, security reviews, industrial automation and R&D. It plans first, builds in git worktrees and checks its own work before saying done. Researched and built with Claude Code.",
    built: [
      "26 agents, each with a narrow job, its own tool permissions and isolated worktrees for builders, generated from one Python source so they never drift",
      "A router skill with 13 references, every fact checked against official documentation and primary sources, dated and tagged with a confidence level",
      "Cross-platform safety hooks in Node: block edits to secret files, TLS bypasses and root deletes, plus a test gate a cloned repository cannot switch on by itself",
      "Auto-activation at session start, so Claude brings in the right agents whenever you ask it to create, build, design or price something",
      "A classical-first optimizer that shrinks test suites, a validator and 66 automated tests running on Ubuntu and Windows",
    ],
    stack: ["Claude Code plugins", "Agent Skills", "Node.js", "Python", "GitHub Actions"],
    live: "https://github.com/Geovany87/devgio-agentkit#install",
    liveLabel: "See how to install it",
    repo: "https://github.com/Geovany87/devgio-agentkit",
    image: "/images/devgio-agentkit",
    imageAlt: "DevGio AgentKit cover: 26 agents, 13 researched references, 66 automated tests and the two install commands",
    media: [],
  },
  {
    slug: "portfolio",
    title: "This portfolio",
    status: "The site you are on",
    summary:
      "A React single-page portfolio built on the Penn LPS Coding Boot Camp brief: About, Portfolio, Contact and Resume sections, a reusable Project component, and form validation.",
    built: [
      "Three.js point cloud drawn from my photo, which moves away from your pointer",
      "Paper.js spring line under the navigation that bends toward the section you are on",
      "React Router, so sections change without a page reload",
      "Contact form with required fields and email format checks",
    ],
    stack: ["React 19", "Vite", "React Router", "Three.js", "Paper.js"],
    live: "/",
    repo: "https://github.com/Geovany87/geovany-portfolio",
    image: "/images/portfolio-desktop",
    imageAlt: "This portfolio's About page: a portrait made of dots beside the headline",
    media: [],
  },
];

// What the boot camp taught, in the order it was taught, and where each part shows up in real work.
export const bootcamp = [
  {
    phase: "Front end",
    learned: ["HTML5 and CSS3", "Flexbox, Grid and Bootstrap", "JavaScript and jQuery", "the DOM and web APIs", "third-party and server-side APIs", "Git and GitHub"],
    applied: "Every client site is built for a 320 px phone first, then tablet, laptop and wide screens.",
  },
  {
    phase: "Back end",
    learned: ["Node.js and npm", "object-oriented JavaScript and tests", "Express.js and REST routes", "MySQL and Sequelize", "MVC with Handlebars", "MongoDB and Mongoose"],
    applied: "The client admin panels validate and save content on the server, behind a password and a signed cookie.",
  },
  {
    phase: "Full stack",
    learned: ["React components and state", "the MERN stack", "authentication with JSON Web Tokens", "progressive web apps", "deployment", "group projects on a shared repo"],
    applied: "All three client sites install on a phone as apps, and this portfolio is the React portfolio from the course, rebuilt.",
  },
];

export const proficiencies = [
  { area: "Front end", items: ["HTML5", "CSS3", "JavaScript (ES6+)", "React", "Next.js", "Responsive, mobile-first design", "Tailwind CSS", "Three.js, GSAP and Paper.js"] },
  { area: "Back end", items: ["Node.js", "Express.js", "REST APIs", "MongoDB and Mongoose", "MySQL", "Authentication and signed cookies"] },
  { area: "Quality", items: ["Vitest and Testing Library", "ESLint", "GitHub Actions CI", "Accessibility (WCAG 2.2)", "SEO and structured data", "Core Web Vitals"] },
  { area: "Cloud and tools", items: ["Git and GitHub", "Vercel and Netlify", "Docker", "Bash and PowerShell", "VS Code and Postman"] },
  { area: "IT support", items: ["CompTIA A+ (2020)", "Windows troubleshooting", "PC repair and maintenance", "Network setup and troubleshooting", "Workstation setup"] },
];

// What I offer, written for the person hiring.
export const services = [
  {
    title: "Websites and web apps",
    text: "Fast, mobile-first sites with an admin panel, so the owner changes prices, photos and promotions without calling a developer.",
    items: ["React and Next.js", "Admin panels and installable apps", "English and Spanish", "Search and accessibility built in"],
  },
  {
    title: "IT support",
    text: "Hands-on support for small offices and shop floors: the computers, printers and network that a business runs on.",
    items: ["PC setup, repair and upgrades", "Windows troubleshooting", "Network and Wi-Fi problems", "Preventive maintenance"],
  },
];

export const education = [
  { title: "Certificate in Full-Stack Web Development", place: "Penn LPS Coding Boot Camp, University of Pennsylvania", year: "2020" },
  { title: "The Web Developer Bootcamp (online course, 47 hours)", place: "Udemy, taught by Colt Steele", year: "2020" },
  { title: "PC Repair and Maintenance", place: "ICPR Junior College, Mayagüez, Puerto Rico", year: "2011" },
];

// Each credential: what it is, who issues it, the year earned, and one plain sentence on what it proves.
// `kind` is "certification" (an exam) or "training" (a completed program). `verify` is an optional link to the
// official record (a Credly badge or the issuer's verification page); paste it in when you have it.
export const certifications = [
  {
    kind: "training",
    name: "Full-Stack Web Development",
    badge: "</>",
    issuer: "Penn LPS Coding Boot Camp, University of Pennsylvania",
    year: "2020",
    verb: "Completed",
    url: "https://lps.upenn.edu",
    verify: "",
    summary:
      "An intensive full stack program built on the MERN stack. It shows I can build a web application end to end: the interface, the server, the database and the deployment.",
    covers: ["HTML, CSS and JavaScript", "React", "Node.js and Express", "MongoDB and MySQL", "REST APIs", "Git and teamwork"],
  },
  {
    kind: "training",
    name: "The Web Developer Bootcamp",
    badge: "47h",
    issuer: "Udemy, taught by Colt Steele",
    year: "2020",
    verb: "Completed",
    url: "https://www.udemy.com",
    verify: "https://www.udemy.com/certificate/UC-c31b4994-3478-4f49-8f25-f9ade037f53d/",
    summary:
      "A 47-hour online web development course I finished before the Penn boot camp, covering the front end, the back end and databases.",
    covers: ["HTML and CSS", "JavaScript", "Node.js and Express", "MongoDB", "REST"],
  },
  {
    kind: "certification",
    verb: "Earned",
    verify: "",
    name: "CompTIA A+",
    badge: "A+",
    issuer: "CompTIA",
    year: "2020",
    url: "https://www.comptia.org/certifications/a",
    summary:
      "The industry-standard certification for IT support. It shows I can set up, repair and troubleshoot computers, phones, printers, operating systems and small networks, and keep them secure.",
    covers: ["Hardware", "Windows and other operating systems", "Networking", "Mobile devices", "Security", "Troubleshooting"],
  },
];

export const experience = [
  {
    title: "Independent web developer",
    place: "Philadelphia, PA",
    when: "2022 to now",
    points: [
      "Design, build and maintain websites, admin panels and installable apps for small businesses",
      "Shipped Maris Nails Studio and Blooming Grace Studio for salons in Puerto Rico, and Blessed Bakes for a Philadelphia treat maker",
    ],
  },
  {
    title: "IT support technician (contract)",
    place: "HMF Express and Eliason Stylecraft Doors, Philadelphia, PA",
    when: "Dec 2024 to Jun 2025",
    points: [
      "Troubleshot systems, monitored the network and maintained software",
      "Cut downtime with reliable workstation setups and preventive maintenance",
    ],
  },
];
