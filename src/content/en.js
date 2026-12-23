// Every English word on the site. src/content/es.js has the same keys in Spanish;
// a test checks that the two files never drift apart.

const en = {
  lang: "en",
  role: "Full-stack developer",

  ui: {
    skip: "Skip to content",
    nav: { about: "About", work: "Work", plans: "Plans", contact: "Contact", resume: "Resume" },
    navLabel: "Main",
    switchTo: "Español",
    switchLabel: "Leer esta página en español",
    newTab: "opens in a new tab",
    profiles: "Profiles",
    emailMe: "Email",
    footer: "Built with React, Three.js and Motion. Designed and written in Philadelphia.",
    download: "Download my resume",
    viewResume: "View resume",
    downloadPdf: "Download resume (PDF)",
    seeCode: "See the code on GitHub",
    codePrivate: "The code is private because it belongs to a client project. I can walk you through it on a call.",
    visitLive: "Visit the live site",
    readCase: "Read the case study",
    backToWork: "All work",
    nextProject: "Next project",
    pauseMotion: "Pause motion",
    playMotion: "Play motion",
    verify: "Verify this credential",
    about: "About",
  },

  home: {
    availability: "Open to developer roles, Philadelphia or remote",
    title: "Websites small businesses run themselves.",
    lead: "Fast sites in English, Spanish or both, with an optional owner panel for prices, photos and promotions.",
    byline: "Full-stack developer in Philadelphia building React and Next.js sites and apps, in English and Spanish. IT support background, CompTIA A+ Core 1 exam passed.",
    bylineShort: "React, Next.js and Node.js developer in Philadelphia. IT support, bilingual.",
    photoAlt: "Geovany Cardoza Vélez",
    logoAlt: "The DevGio mark, a G drawn through nine points, assembled in 3D",
    doorsLabel: "Choose what brings you here",
    doors: {
      business: { title: "I run a business", text: "Websites, apps and logos, plans and prices, and the sites I have built." },
      hiring: { title: "Hire me", text: "Skills, projects and resume: React, Next.js and Node.js." },
    },

    timeLabel: "Philadelphia",
    workTitle: "Selected work",
    workLead: "Sites running today for salons in Puerto Rico and a treat maker in Philadelphia, each with its own admin panel.",
    allWork: "See all work",
    business: {
      title: "For businesses",
      intro: "For salons, bakeries and other local businesses: a site that brings in bookings and orders, with an optional admin panel so you change prices, photos and promotions yourself.",
      servicesTitle: "What I make",
      serviceGroups: [
        {
          title: "Build",
          items: [
            { title: "Websites", text: "Fast business sites in English, Spanish or both, with an optional admin panel for prices, photos and promotions." },
            { title: "Web apps and SaaS", text: "Client portals, dashboards and subscription products with sign-in, payments and a database." },
            { title: "Online ordering and stores", text: "Menus, catalogs and checkouts, or orders sent complete to WhatsApp." },
            { title: "AI assistants and automation", text: "Chat assistants that know your business, and workflows that connect the apps you already use." },
          ],
        },
        {
          title: "Brand and search",
          items: [
            { title: "Logos and brand identity", text: "A logo built on a grid, colors, type and a short guide, with files for print and the web." },
            { title: "Print and social graphics", text: "Flyers, business cards, QR cards and posts sized for print and every feed." },
            { title: "Search and Google presence", text: "Google Business Profile, Search Console, structured data and a fast site Google can read." },
          ],
        },
      ],
      plansTeaser: "Four plans with a written scope and a fixed price, from a one-page starter site to bookings and online payments.",
      plansLink: "See plans and prices",
      processTitle: "How a project goes",
      process: [
        { title: "We talk", text: "A short call or message about your business, your customers and what is not working today." },
        { title: "You get a plan and a price", text: "A written scope, a fixed price and a date, before any work starts." },
        { title: "I build, you review", text: "You see the site on your phone while it is built and tell me what to change." },
        { title: "Launch and hand over", text: "Your domain, your admin password, a QR code for the front desk, and me a message away." },
      ],
      cta: "Tell me about your business",
    },

    hiring: {
      title: "Hire me",
      bio: [
        "I build and maintain web apps that real businesses use every day: three client sites are live, each with an owner admin panel and an installable app, plus an open-source Claude Code plugin with 66 automated tests. My newest work is for DevGio, my own studio, and uses an AI-assisted engineering workflow that I direct.",
        "I also bring hands-on IT support experience. I have repaired PCs, set up workstations and kept a Philadelphia door and frame manufacturer's systems running. That taught me the value of things that keep working.",
        "I started teaching myself to code in 2017 with books, courses, video tutorials and official documentation. I then completed the Penn LPS Coding Boot Camp at the University of Pennsylvania in 2020 and passed the CompTIA A+ Core 1 exam. I work in English and Spanish.",
      ],
      facts: [
        ["Based in", "Philadelphia, PA. Open to remote work"],
        ["Trained at", "Penn LPS Coding Boot Camp, 2020"],
        ["Passed", "CompTIA A+ Core 1 exam"],
        ["Works in", "English and Spanish"],
        ["Looking for", "A full-time full-stack or front-end role, in Philadelphia or remote"],
      ],
      stackTitle: "What I work with",
      credentialsTitle: "Credentials",
      openSourceTitle: "Open source",
      bootcampTitle: "What the boot camp taught me, and where it shows",
      bootcampIntro: "The course moves from the browser to the server to full applications. These are the three stages in the order I learned them, and where each shows up in work that is live today.",
      inMyWork: "In my work:",
      cta: "Contact me about a role",
    },
  },

  plans: {
    title: "Plans and prices",
    lead: "Every plan starts with a written scope and a fixed price. Puerto Rico and US mainland prices differ because costs differ.",
    regions: { pr: "Puerto Rico", us: "US mainland" },
    from: "from",
    items: [
      {
        key: "starter", name: "Starter", level: 3, for: "A first site so customers can find you", price: "$300 to $800",
        includes: ["A one-page site that works on any phone", "English, Spanish or both", "WhatsApp and call buttons, your hours and a map", "Google Business Profile setup", "A QR code for your counter or flyers"],
      },
      {
        key: "essential", name: "Essential", level: 5, for: "A complete bilingual site", pr: "$1,350", us: "$2,250",
        includes: ["Up to 5 pages in English and Spanish", "Contact form, WhatsApp button and QR code", "Google Business Profile and basic search setup", "Built for phones first"],
      },
      {
        key: "recommended", name: "Recommended", level: 7, featured: true, for: "A site you update yourself", pr: "$2,500", us: "$4,100",
        includes: ["Everything in Essential, up to 8 pages", "Admin panel for prices, photos and promotions", "Installable app and WhatsApp bookings or orders", "Visitor stats and 1 hour of training"],
      },
      {
        key: "comprehensive", name: "Comprehensive", level: 9, for: "Bookings, staff and payments", pr: "$3,800", us: "$6,400",
        includes: ["Everything in Recommended, up to 15 pages", "Admin for several users, categories and schedules", "Fuller booking and ordering, with online payments if you want them", "Local search markup and 2 hours of training"],
      },
    ],
    care: "Optional care plan after launch: from $45 a month in Puerto Rico and $75 on the US mainland, for updates, backups and small changes.",
    note: "Prices cover my work. The domain, hosting and payment fees are billed at cost, in your name.",
  },

  work: {
    title: "Work",
    lead: "Sites for real clients, live on the web, plus open-source tooling. Each case study has the live site and recordings of it in use. The open-source work links to its code.",
    clientWork: "Client work",
    otherWork: "Open source and this site",
    goal: "The goal",
    built: "What I built",
    meta: { client: "Client", stack: "Built with", status: "Status" },
    recordings: "Recordings",
  },

  contact: {
    title: "Contact",
    lead: "Tell me what your business does and what you need. I answer within one business day, in English or Spanish.",
    leadJob: "Tell me about the role and your team. I am open to full-time work in Philadelphia or remote, and I answer within one business day.",
    direct: "Or write to me directly at",
    topicLegend: "I'm writing about",
    topics: { business: "A website or app for my business", job: "A job opening", other: "Something else" },
    name: "Name",
    email: "Email address",
    message: "Message",
    send: "Open email to send",
    sendDirect: "Send message",
    sending: "Sending…",
    delivered: "Message sent. I answer within one business day.",
    failed: "The message could not be sent from here, so your email app should open with it ready. If it does not open, copy the message and send it to",
    privacy: "Your message goes to my inbox through Resend, an email service. This website does not store it.",
    sent: "Your email app should open with the message ready. Press send there to reach me. If it does not open, copy the message and send it to",
    copy: "Copy message",
    copied: "Message copied.",
    copyFailed: "The message could not be copied. Select the text above and copy it.",
    errors: {
      name: "Enter your name.",
      email: "Enter your email address.",
      emailFormat: "Enter an email address like name@example.com.",
      message: "Write a message.",
    },
    subject: { business: "Project inquiry from", job: "Job opportunity for Geovany, from", other: "Portfolio message from" },
  },

  cta: {
    title: "Build once. Run it yourself.",
    text: "Have a project or a role in mind? Websites, apps or brands. I answer within one business day, in English or Spanish.",
    button: "Start a conversation",
  },

  resume: {
    title: "Resume",
    summary: "Full-stack and front-end developer who builds React, Next.js and Node.js sites and apps, in English and Spanish, with an IT support background. Passed the CompTIA A+ Core 1 exam.",
    file: "/Geovany-Cardoza-Resume.pdf",
    location: "Philadelphia, PA, or remote",
    contactLabel: "Contact",
    skills: "Skills",
    projects: "Selected projects",
    clientGroup: "Client work and open source",
    studioGroup: "DevGio, my sole proprietorship in Philadelphia",
    experience: "Relevant experience",
    fullHistory: "The PDF lists every job since 2015.",
    education: "Education",
    certifications: "Exams",
    clientItems: [
        { name: "Maris Nails Studio", status: "Live", text: "Next.js site, installable app and owner admin panel for a nail salon in Toa Baja, Puerto Rico.", href: "https://www.marisnailstudio.com/" },
        { name: "Blooming Grace Studio", status: "Live", text: "Mobile-first site with service filters, dated promotions and an admin panel for a studio in Cabo Rojo, Puerto Rico.", href: "https://blooming-grace-site.vercel.app/" },
        { name: "Blessed Bakes", status: "Live", text: "Bilingual site and app with Three.js animation and a WhatsApp order form for a Philadelphia treat maker.", href: "https://blessed-bakes-site.vercel.app/" },
        { name: "DevGio AgentKit", status: "Open source, version 1.0.0, MIT", text: "Claude Code plugin with 26 specialist agents, safety hooks and 66 automated tests.", href: "https://github.com/Geovany87/devgio-agentkit" },
    ],
    studioItems: [
        { name: "DevGio AgentKit Pro", status: "Prototype, not yet sold", text: "53 agent skills for Claude Code and Codex and 24 local Python command-line tools, with a unit test suite." },
        { name: "Aether Studio", status: "Private preview, not deployed", text: "Single-page product preview without React that works offline, checked against WCAG 2.2 AA and tested with Playwright and axe across 10 color themes. Its 5-second hero animation is rendered locally with Python and FFmpeg." },
    ],
    aiNote: "The DevGio projects were built with AI coding agents (Claude Code and Codex) under my direction, as part of an AI-assisted engineering workflow.",
  },

  notFound: { title: "This page does not exist", lead: "The link may be old or mistyped.", home: "Go to the home page" },

  projects: {
    maris: {
      title: "Maris Nails Studio",
      client: "Nail salon in Toa Baja, Puerto Rico",
      status: "Live at marisnailstudio.com",
      summary: "A website, installable app and owner admin panel. Clients see services, prices and recent work, then send a booking request that opens WhatsApp with every answer already written.",
      goal: "Give the salon one place to show services, prices and recent work, and turn a booking into one complete WhatsApp message, while the owner keeps every price and photo up to date herself.",
      built: [
        "Admin panel where the owner edits prices, services, promotions, photos and policies, live in seconds with no redeploy",
        "Content stored as one JSON file on Vercel Blob, with server-side validation and signed-cookie sign-in, no database",
        "Installable app with separate install steps for Android, iPhone and in-app browsers",
        "QR codes on printed flyers that bring people straight to the site",
      ],
      imageAlt: "Maris Nails Studio home page: the headline “Uñas hechas con calma y al detalle” next to a photo of a manicure",
      media: {
        admin: { label: "Admin panel walkthrough", note: "The owner signs in and edits the home page, business details, services and gallery." },
        phone: { label: "Phone scroll-through", note: "The live site at 390 px wide, with the booking bar fixed at the bottom." },
      },
    },
    blooming: {
      title: "Blooming Grace Studio",
      client: "Hair, nail and beauty studio in Cabo Rojo, Puerto Rico",
      status: "Live on Vercel, custom domain coming soon",
      summary: "A mobile-first site where clients filter services by category, see promotions and before-and-after photos, and send a consultation through WhatsApp before booking.",
      goal: "Let clients find the right service from their phone and ask about it before booking, with seasonal specials that run on their own.",
      built: [
        "Services menu with category filters and optional prices, taken from the studio's booking page",
        "Consultation form that checks each field and opens WhatsApp with the message ready, storing no client data",
        "Seasonal specials that show and hide themselves by date, in Puerto Rico time",
        "Password-protected admin panel, incremental static regeneration and an installable app",
      ],
      imageAlt: "Blooming Grace Studio home page: gold headline on dark blue, beside a photo of the studio's sign",
      media: {
        phone: { label: "Phone scroll-through", note: "The live site at 390 px wide: hero, services and promotions." },
      },
    },
    blessed: {
      title: "Blessed Bakes",
      client: "Home treat maker in Philadelphia",
      status: "Live on Vercel, in English and Spanish",
      summary: "A bilingual website and installable app. Customers browse chocolate-covered strawberries, cakesicles and cake pops with prices, then send a complete order by WhatsApp or text.",
      goal: "Replace back-and-forth Instagram messages with a menu that has prices and an order form that writes the whole order for the customer, in English or Spanish.",
      built: [
        "Three.js hero of a strawberry dipped in cream that tilts toward the mouse and turns as you scroll, driven by GSAP ScrollTrigger",
        "A 3D or Paper.js animation for each treat on the menu, loaded only near the screen and paused when it leaves",
        "English at / and Spanish at /es from one set of components, with an admin panel where the owner edits both languages",
        "Order form that writes the whole order for WhatsApp or SMS, storing nothing on the server",
      ],
      imageAlt: "Blessed Bakes home page: the headline “Sweet treats for every craving” beside a 3D strawberry dipped in cream",
      media: {
        laptop: { label: "Laptop scroll-through", note: "The 3D hero turning with the scroll, then the menu with an animation for each treat." },
        phone: { label: "Phone scroll-through", note: "The live site at 390 px wide, with the quick order bar at the bottom." },
      },
    },
    "devgio-agentkit": {
      title: "DevGio AgentKit",
      client: "Open-source Claude Code plugin",
      status: "Version 1.0.0 on GitHub, MIT license",
      summary: "A Claude Code plugin that works like a small studio of AI specialists: 26 agents for web apps, logos, client quotes for Puerto Rico and the US mainland, security reviews, industrial automation and R&D.",
      goal: "Make an AI coding assistant work the way a careful studio does: plan first, build in an isolated git worktree, and prove the work passes its checks before saying it is done.",
      built: [
        "26 agents, each with a narrow job, its own tool permissions and isolated worktrees for builders, generated from one Python source so they never drift",
        "A router skill with 13 references, every fact checked against primary sources, dated and tagged with a confidence level",
        "Cross-platform safety hooks in Node that block edits to secret files, TLS bypasses and root deletes",
        "Auto-activation at session start, so the right agents join whenever you ask to create, build, design or price something",
        "A classical-first optimizer that shrinks test suites, a validator and 66 automated tests on Ubuntu and Windows",
      ],
      liveLabel: "See how to install it",
      imageAlt: "DevGio AgentKit cover: 26 agents, 13 researched references, 66 automated tests and the two install commands",
      media: {},
    },
    portfolio: {
      title: "This portfolio",
      client: "React single-page app, English and Spanish",
      status: "The site you are on",
      summary: "Rebuilt from the Penn LPS Coding Boot Camp portfolio brief: prerendered pages in two languages, a case study for each project, and the DevGio logo built in 3D.",
      goal: "Show employers and clients real, deployed work in one place, fast on a slow phone and readable without JavaScript.",
      built: [
        "The DevGio logo in Three.js: it assembles from scattered points, follows your pointer, comes apart as you scroll, and stops when off screen or paused",
        "Every route in English and Spanish prerendered to static HTML, with hreflang links for search engines",
        "Contact form that routes by topic, with required fields and email format checks",
        "Lint, tests and the build on every push with GitHub Actions",
      ],
      liveLabel: "Back to the home page",
      imageAlt: "This portfolio's home page: the DevGio mark in 3D beside the headline",
      media: {},
    },
  },

  certifications: {
    penn: {
      name: "Full-Stack Web Development",
      issuer: "Penn LPS Coding Boot Camp, University of Pennsylvania",
      verb: "completed",
      summary: "An intensive full-stack program built on the MERN stack: the interface, the server, the database and the deployment.",
      covers: ["HTML, CSS and JavaScript", "React", "Node.js and Express", "MongoDB and MySQL", "REST APIs", "Git and teamwork"],
    },
    udemy: {
      name: "The Web Developer Bootcamp",
      issuer: "Udemy, taught by Colt Steele",
      verb: "completed",
      summary: "A 47-hour online course I finished before the Penn boot camp, covering the front end, the back end and databases.",
      covers: ["HTML and CSS", "JavaScript", "Node.js and Express", "MongoDB", "REST"],
    },
    aplus: {
      name: "CompTIA A+ Core 1 exam",
      issuer: "CompTIA",
      verb: "passed",
      summary: "The first of the two A+ exams. It covers hardware, networks, mobile devices, virtualization and cloud basics, and troubleshooting.",
      covers: ["Hardware", "Networking", "Mobile devices", "Virtualization and cloud", "Troubleshooting"],
    },
  },

  bootcamp: [
    {
      phase: "Front end",
      learned: ["HTML5 and CSS3", "Flexbox, Grid and Bootstrap", "JavaScript and jQuery", "the DOM and web APIs", "third-party APIs", "Git and GitHub"],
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
      applied: "All three client sites install on a phone as apps, and this portfolio is the course's React portfolio, rebuilt.",
    },
  ],

  proficiencies: [
    { area: "Languages", items: ["JavaScript (ES6+)", "HTML5", "CSS3", "Python", "SQL (MySQL)", "Bash and PowerShell"] },
    { area: "Front end", items: ["React", "Next.js", "Vite and React Router", "Responsive, mobile-first design", "Tailwind CSS", "Three.js, GSAP and Motion"] },
    { area: "Back end and tooling", items: ["Node.js and Express.js", "REST APIs", "MongoDB and MySQL", "Authentication and signed cookies", "Git and GitHub Actions", "Vercel and Netlify"] },
    { area: "Testing and accessibility", items: ["Vitest and Testing Library", "Playwright and axe", "ESLint", "Accessibility (WCAG 2.2)", "SEO and Core Web Vitals"] },
    { area: "Design and media", items: ["Logo and SVG design", "InDesign and Photoshop", "Tagged accessible PDFs", "Remotion and FFmpeg"] },
    { area: "AI-assisted workflow", items: ["Claude Code and Codex", "Agent skills and plugins", "Test-first builds with human review"] },
    { area: "IT support", items: ["CompTIA A+ Core 1 (exam passed)", "Windows troubleshooting", "PC repair and maintenance", "Network setup and troubleshooting", "Workstation setup"] },
  ],

  experience: [
    {
      title: "Independent web developer",
      place: "Philadelphia, PA",
      when: "2022 to present",
      points: [
        "Design, build and maintain websites, admin panels and installable apps for small businesses",
        "Shipped Maris Nails Studio and Blooming Grace Studio for salons in Puerto Rico, and Blessed Bakes for a Philadelphia treat maker",
      ],
    },
    {
      title: "IT support technician and welding fabricator (contract)",
      place: "HMF Express, Philadelphia, PA",
      when: "Dec 2024 to Jun 2025",
      points: [
        "Set up shop-floor computers, maintained systems, and troubleshot hardware and networks to reduce downtime",
        "Audited the network server cabinet and wrote a practical modernization plan",
        "Turned daily tracking problems into a JavaScript kiosk prototype with badge login, barcode and QR part tracking, and station routing",
        "Fabricated and repaired metal parts with MIG welding, working from engineers' technical drawings",
      ],
    },
  ],

  education: [
    { title: "Certificate in Full-Stack Web Development", place: "Penn LPS Coding Boot Camp, University of Pennsylvania", year: "2020" },
    { title: "The Web Developer Bootcamp (online course, 47 hours)", place: "Udemy, taught by Colt Steele", year: "2020" },
    { title: "PC Repair and Maintenance", place: "ICPR Junior College, Mayagüez, Puerto Rico", year: "2011" },
  ],

  // Title and description for each route: browser tab, search results and link previews.
  pages: {
    "/": {
      title: "Geovany Cardoza Vélez | Full-stack developer in Philadelphia",
      description: "Websites in English and Spanish that small businesses in Philadelphia and Puerto Rico run themselves. Open to full-time full-stack roles.",
    },
    "/portfolio": {
      title: "Work | Geovany Cardoza Vélez",
      description: "Live client work by Geovany Cardoza Vélez: Maris Nails Studio, Blooming Grace Studio and Blessed Bakes, plus the open-source DevGio AgentKit. Each links to the live work.",
    },
    "/plans": {
      title: "Plans and prices | Geovany Cardoza Vélez",
      description: "Website plans for small businesses, from a $300 starter page to bookings and payments, with Puerto Rico and US mainland prices and an optional care plan.",
    },
    "/contact": {
      title: "Contact | Geovany Cardoza Vélez",
      description: "Tell Geovany Cardoza Vélez about your business, your project or your open role. Expect an answer within one business day, in English or Spanish.",
    },
    "/resume": {
      title: "Resume | Geovany Cardoza Vélez",
      description: "Resume of Geovany Cardoza Vélez, full-stack and front-end developer in Philadelphia: React, Next.js, Node.js, projects and CompTIA A+ Core 1. Download the PDF.",
    },
  },
  caseStudyTitle: (title) => `${title}, case study | Geovany Cardoza Vélez`,
  notFoundPage: { title: "Page not found | Geovany Cardoza Vélez", description: "This page does not exist." },
  ogAlt: "Geovany Cardoza Vélez, full-stack developer in Philadelphia. Websites and apps in React, Next.js and Node.js, in English and Spanish",
};

export default en;
