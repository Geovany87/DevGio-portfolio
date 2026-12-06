// All the words and links of the portfolio live here, so updating the site means editing one file.

export const profile = {
  name: "Geovany Cardoza",
  role: "Full stack developer",
  city: "Philadelphia, Pennsylvania",
  email: "devgio2026@gmail.com",
  github: "https://github.com/Geovany87",
  linkedin: "https://www.linkedin.com/in/geovany-cardoza-b4b251317",
  photo: "/images/geovany.jpg",
  resume: "/Geovany-Cardoza-Resume.pdf",
};

// Each project: the image opens the live site, and the repo link opens its GitHub repository.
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
    image: "/images/maris-poster.jpg",
    imageAlt: "Maris Nails Studio home page: the headline “Uñas hechas con calma y al detalle” next to a photo of a manicure",
    media: [
      {
        label: "Admin panel walkthrough",
        src: "/videos/maris-walkthrough.mp4",
        poster: "/images/maris-poster.jpg",
        shape: "wide",
        note: "The owner signs in and edits the home page, business details, services and gallery.",
      },
      {
        label: "Phone scroll-through",
        src: "/videos/maris-scroll.mp4",
        poster: "/images/maris-mobile.jpg",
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
    image: "/images/blooming-desktop.jpg",
    imageAlt: "Blooming Grace Studio home page: gold headline on dark blue, beside a photo of the studio's sign",
    media: [
      {
        label: "Phone scroll-through",
        src: "/videos/blooming-scroll.mp4",
        poster: "/images/blooming-mobile.jpg",
        shape: "tall",
        note: "The live site at 390 px wide: hero, services and promotions.",
      },
    ],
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
    image: "/images/portfolio-desktop.jpg",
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
    applied: "The salon admin panels validate and save content on the server, behind a password and a signed cookie.",
  },
  {
    phase: "Full stack",
    learned: ["React components and state", "the MERN stack", "authentication with JSON Web Tokens", "progressive web apps", "deployment", "group projects on a shared repo"],
    applied: "Both salon sites install on a phone as apps, and this portfolio is the React portfolio from the course, rebuilt.",
  },
];

export const proficiencies = [
  { area: "Front end", items: ["HTML5", "CSS3", "JavaScript (ES6+)", "React", "Next.js", "Responsive, mobile-first design", "Tailwind CSS", "Three.js and Paper.js"] },
  { area: "Back end", items: ["Node.js", "Express.js", "REST APIs", "MongoDB and Mongoose", "MySQL", "Authentication"] },
  { area: "Cloud and tools", items: ["Git and GitHub", "Vercel and Netlify", "Docker", "Bash and PowerShell", "VS Code and Postman"] },
  { area: "IT support", items: ["CompTIA A+ certified", "Windows troubleshooting", "PC repair and maintenance", "Workstation setup"] },
];

export const education = [
  { title: "Certificate in Full-Stack Web Development", place: "Penn LPS Coding Boot Camp, University of Pennsylvania", year: "2020" },
  { title: "PC Repair and Maintenance", place: "ICPR Junior College, Mayagüez, Puerto Rico", year: "2011" },
];

export const certifications = ["CompTIA A+"];

export const experience = [
  {
    title: "Founder and web developer, Genticore",
    place: "Philadelphia, PA",
    when: "2022 to now",
    points: [
      "Design, build and maintain websites, admin panels and installable apps for small businesses",
      "Shipped Maris Nails Studio and Blooming Grace Studio for salons in Puerto Rico",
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
