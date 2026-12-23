# Geovany Cardoza Vélez: Developer Portfolio

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-0.187-000000?logo=threedotjs&logoColor=white)
![Motion](https://img.shields.io/badge/Motion-15-FFF312?logo=framer&logoColor=black)
![Vitest](https://img.shields.io/badge/tested%20with-Vitest-6E9F18?logo=vitest&logoColor=white)
![Lighthouse](https://img.shields.io/badge/Lighthouse-SEO%20100%20%C2%B7%20A11y%20100-F44B21?logo=lighthouse&logoColor=white)

## Description

The portfolio of Geovany Cardoza Vélez, full-stack developer, in English and Spanish. It is a React single-page application that is prerendered to static HTML, so every page is readable before any JavaScript runs. It is built on the portfolio brief from the **Penn LPS Coding Boot Camp** at the University of Pennsylvania (Full-Stack Web Development, 2020), and it is now a working site for two audiences:

- **Business owners** see what I build (websites, web apps, online ordering, logos and brand identity, and AI assistants and automation), the plans and fixed prices, and the client sites I have made.
- **Employers** see my background, stack, credentials, open-source work and resume.

- **Motivation:** show real, deployed work, each with its live site and a recording of it in use, plus the code when the repository is public.
- **Why I built it:** to rebuild the course's React portfolio with what I have learned since, and to run it the way I run client work: plan, build, test, document, deliver.
- **Problem it solves:** in one place, a visitor can see who I am, what I have built, what it costs, how to contact me and my resume.
- **Current version (v5, the DevGio blueprint):** a grid-based identity. The logo is a G drawn through points on a 3 x 3 grid, and the site uses dark ink bands, a 3D mark built with Three.js in the hero, and one accent colour for the current section.
- **What I learned:**
  - Building the logo and its construction grid first, then the site on top of it, so brand rules (clear space, minimum sizes, colours) are checked in code.
  - Turning the logo into a Three.js scene that assembles itself from points, with a still SVG for people who ask for less motion (`prefers-reduced-motion`).
  - Scroll-driven CSS animations (`animation-timeline: view()`) that only run where the browser supports them, so the page is complete without them.
  - Serving every page in English and Spanish from one set of components, with `hreflang` links, and a test that keeps both languages' content the same shape.
  - Splitting the home page into two clear paths (business owners and employers), with a separate plans and prices page that can be shared on its own.
  - Loading heavy libraries with `import()` so the page text arrives first, and prerendering every route at build time.
  - Testing a React form with Vitest and Testing Library, and running lint, tests and the build on every push with GitHub Actions.
  - Running a redesign like a client job: a written plan with acceptance criteria, a rollback step, a review gate, and the documents a client receives (see `docs/`).

![Geovany Cardoza Vélez, full-stack developer in Philadelphia](public/og-image-v2.jpg)

## Table of Contents

- [User Story](#user-story)
- [Acceptance Criteria](#acceptance-criteria)
- [Installation](#installation)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [Tests and Quality](#tests-and-quality)
- [SEO](#seo)
- [Logo](#logo)
- [Projects Shown](#projects-shown)
- [Deployment](#deployment)
- [Credits](#credits)
- [License](#license)
- [Questions](#questions)

## User Story

```md
AS AN employer looking for candidates with experience building single-page applications
I WANT to view a potential employee's deployed React portfolio of work samples
SO THAT I can assess whether they're a good candidate for an open position
```

## Acceptance Criteria

| The course asks for | Where it is |
| --- | --- |
| A header, a section for content and a footer | `App.jsx`: `Header`, `<Outlet />`, `Footer` |
| The developer's name and navigation with About Me, Portfolio, Contact and Resume, with the current section highlighted | `Header.jsx`. The current link is bold and sits on the accent dot from the logo. Labeled About, Work, Contact and Resume (and in Spanish at `/es`). |
| Clicking a title loads that section without a page reload | React Router routes in `routes.jsx` |
| About Me is the default section on first load | the index route `/` |
| About Me has a recent photo and a short bio | `pages/Home.jsx` (the photo beside my name in the hero, and the "For employers" bio) |
| Portfolio shows titled images of applications, linking to the deployed app and its GitHub repo | `pages/Work.jsx` and `components/ProjectCard.jsx`; each project has a case study (`pages/CaseStudy.jsx`) with the live site, and a GitHub link when the repository is public |
| Contact has name, email and message, with required-field and email-format validation | `pages/Contact.jsx` and `utils/helpers.js` |
| Resume has a link to download the resume and a list of proficiencies | `pages/Resume.jsx` and `public/Geovany-Cardoza-Resume.pdf` |
| The footer has GitHub, LinkedIn and a third profile | `components/Footer.jsx` (GitHub, LinkedIn and email) |

The course asks for six applications. This portfolio shows only real, finished work: three client sites, one open-source developer tool (DevGio AgentKit) and this portfolio. More will be added as they ship.

## Installation

You need [Node.js](https://nodejs.org/) 20 or newer.

```bash
git clone https://github.com/Geovany87/DevGio-portfolio.git
cd DevGio-portfolio
npm install
npm run dev
```

Open http://localhost:5173.

## Usage

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server at http://localhost:5173 |
| `npm run build` | Builds the site into `dist/`, prerenders every route and writes the sitemap |
| `npm run preview` | Serves the built site at http://localhost:4173 |
| `npm run lint` | Checks the code with ESLint |
| `npm test` | Runs the Vitest tests |
| `npm run check` | Lint, tests and build, the same steps CI runs |

Words live in `src/content/en.js` and `src/content/es.js` (same keys in both; `npm test` fails if they drift apart). Links, files and years that are the same in both languages live in `src/utils/data.js`. Colors and fonts are at the top of `src/index.css`.

To add a project, add an object to the `projects` array in `data.js` and its words under `projects` in both content files, then put its screenshot in `public/images/` as two WebP files (`name-720.webp` and `name-1280.webp`) and any videos in `public/videos/`. `npm test` checks that every file a project points to exists.

To update the resume PDFs (English and Spanish), edit the content files, then run `npm run build`, `node scripts/resume-pdf.mjs` and `npm run build` again. The script needs Playwright, which is not a dependency of this site: set `NODE_PATH` to a `node_modules` folder that has it (it uses Microsoft Edge; set `PW_CHANNEL` for another browser). Without Playwright, open `/resume` in Chrome, print it and choose **Save as PDF**.

## Project Structure

```
public/
  images/                 Photo and project screenshots
  videos/                 Project recordings (H.264, no audio)
  Geovany-Cardoza-Resume.pdf
  og-image-v2.jpg         Picture shown when the site is shared (1200 x 630)
  brand/                  Logo files: SVG for the web, PNG for profiles and slides
scripts/
  prerender.mjs           Writes each route as HTML, plus sitemap.xml and robots.txt
.github/workflows/ci.yml  Lint, test and build on every push
src/
  components/
    Header.jsx            Name, the four sections and the language switch
    ProjectCard.jsx       One project in a list, linking to its case study
    Certification.jsx     One credential card
    Footer.jsx            Call to action, GitHub, LinkedIn and email, on every page
    PageHead.jsx          The dark title band at the top of inner pages
    LocalTime.jsx         My local time in Philadelphia, shown in the hero
    LogoScene.jsx         The DevGio mark in Three.js: hero version and compact footer version
    Icons.jsx             Inline SVG icons
    Logo.jsx              The logo mark, in its line and dots versions
  pages/
    Home.jsx              About Me: hero, services, process, work and the employer path
    Work.jsx              Portfolio: every project
    Plans.jsx             Plans and prices (/plans), shareable on their own
    CaseStudy.jsx         One project in depth (/portfolio/:slug)
    Contact.jsx
    Resume.jsx
    NotFound.jsx
  utils/
    data.js               Links, files and years shared by both languages
    helpers.js            Email check and reduced-motion check
    seo.js                Titles, descriptions and structured data for each route
    three-lite.js         Only the Three.js parts that are used
  content/
    en.js, es.js          Every word on the site, in English and Spanish
  test/setup.js           Test setup
  App.jsx                 Header, content, footer, and the section transition
  i18n.jsx                Language from the URL (/es), localized links, content merging
  routes.jsx              The routes in both languages, shared by the browser and the prerender
  main.jsx                Starts React in the browser
  entry-server.jsx        Renders a route to HTML at build time
  index.css               Mobile-first styles (600, 900 and 1200 px steps)
docs/redesign-v4/         The v4 plan: tasks with acceptance criteria (prd.json) and the rollback steps
docs/redesign-v5/         The v5 plan and what I learned building it
docs/brand/               Logo blueprint (grid, clear space, sizes, colours) and the licensing check
docs/client-package/      The project documented as a client job: estimate, SOW, invoice, receipt, IP, certificate, handoff
THIRD-PARTY-LICENSES.md   Fonts and libraries the site ships, with their licences
```

### Design (v5, the DevGio blueprint)

- **The grid is the brand.** The logo is a G drawn through points on a 3 x 3 grid, and a faint construction grid sits behind every page. Dark ink bands (header, hero, page titles, footer) carry the 3D mark and the large type; light paper sections carry the reading. One accent blue. Type is Outfit for headings and Instrument Sans for reading. Tokens, contrast and the logo rules are in [docs/brand/logo-blueprint.md](docs/brand/logo-blueprint.md).
- **Services.** The business path lists what I make in two groups: Build (websites, web apps and SaaS, online ordering and stores, AI assistants and automation), and Brand and search (logos and brand identity, print and social graphics, search and Google presence).
- **The 3D mark.** In the hero the DevGio mark assembles itself from scattered points: the stroke is a beam of points with a light pulse running into the blue centre, the nodes are lit spheres, and it stands on a blueprint floor. It follows the pointer and comes apart as you scroll. The footer has a compact version that assembles once when you reach it, then rests.
- **Motion.** One load sequence (the headline rises word by word), the 3D mark, and scroll-driven reveals for screenshots and the process line. All of it stops with `prefers-reduced-motion` (the plain SVG mark shows instead), and the hero has its own pause button that is remembered between visits.

## Tests and Quality

- **ESLint** with the React Hooks rules (`npm run lint`).
- **Vitest and Testing Library** (`npm test`):
  - the email check;
  - the contact form: required fields, email format, focus on the first error, and the email it opens;
  - project data: every image, video and poster exists, and every repo link points to GitHub;
  - SEO data: every route in both languages has a title and a description of search-friendly length;
  - content: the English and Spanish files have the same keys and no empty text.
- **GitHub Actions** runs lint, tests and the build on every push and pull request.
- **Lighthouse:** version 2 scored 100 for accessibility, best practices and SEO. Run it again on the redesign after deploying.
- Tested by hand at 320, 390, 768 and 1366 px wide, with no sideways scrolling and no tap target under 44 px.

## SEO

- Every route is real HTML at build time in English and Spanish, with its own title, description, canonical link, `hreflang` alternates and `og:locale`.
- Open Graph and Twitter tags, with a 1200 x 630 preview image.
- JSON-LD structured data: a `Person` (linked to GitHub and LinkedIn, alumnus of the University of Pennsylvania), the `WebSite`, and a `ProfilePage` on the home page.
- `sitemap.xml` (with language alternates) and `robots.txt`, and a real 404 page that asks search engines not to index it.
- Responsive WebP images, preloaded fonts, and Three.js loaded after the page text.
- Favicon in the sizes Google uses next to search results (48, 96 and 192 px, plus `favicon.ico`), and a web app manifest.
- **Search Console:** add the site as a URL-prefix property, choose the HTML tag method, and copy only the `content` code into a Vercel environment variable named `GOOGLE_SITE_VERIFICATION` (for Bing: `BING_SITE_VERIFICATION`). Redeploy, verify, then submit `sitemap.xml`.
- **IndexNow:** the key file in `public/` lets Bing and other IndexNow engines be told about new pages.

## Logo

<img src="public/brand/logo-dots.svg" alt="The logo's large version: eight dots on a 3 by 3 grid joined by one line into a G, ending on a blue centre dot" width="120"> <img src="public/brand/logo.svg" alt="The logo: a single thick stroke drawing a G that ends on a blue dot" width="120">

One stroke on a 3 x 3 grid draws a **G**. Its first three sides are a **C**, for Cardoza. The stroke ends on the centre point, in the site's one accent color, the same dot that marks the current section in the navigation. The idea: separate points joined into one line, the way separate parts of a business are connected into one working website.

| Version | Use it for | File |
| --- | --- | --- |
| Line mark | Header, small sizes, anything under 64 px | `public/brand/logo.svg`, `logo-light.svg` for dark backgrounds |
| Dots mark | Large sizes only: slides, profile banners, print | `public/brand/logo-dots.svg` |
| App icon | Favicon, GitHub and LinkedIn avatar, phone home screen | `public/favicon.svg`, `public/brand/icon-512.png` |

Colors: ink `#0E1B3D`, accent `#3048E0` (`#6F86FF` on dark), paper `#F3F4F1`. The mark also works in one color, without the accent dot. Keep clear space around it equal to the dot's width, and do not stretch, rotate or outline it.

## Projects Shown

| Project | Live | Code |
| --- | --- | --- |
| Maris Nails Studio | [marisnailstudio.com](https://www.marisnailstudio.com/) | [marisstudio](https://github.com/Geovany87/marisstudio) |
| Blooming Grace Studio | [blooming-grace-site.vercel.app](https://blooming-grace-site.vercel.app/) | [blooming-grace-site](https://github.com/Geovany87/blooming-grace-site) |
| Blessed Bakes | [blessed-bakes-site.vercel.app](https://blessed-bakes-site.vercel.app/) | [blessed-bakes-site](https://github.com/Geovany87/blessed-bakes-site) |
| DevGio AgentKit (open source) | [install guide](https://github.com/Geovany87/devgio-agentkit#install) | [devgio-agentkit](https://github.com/Geovany87/devgio-agentkit) |
| This portfolio | this site | [DevGio-portfolio](https://github.com/Geovany87/DevGio-portfolio) |

## Deployment

- **Vercel:** import the repository. `vercel.json` sets the build and serves `/portfolio` from `portfolio.html` (`cleanUrls`).
- **Netlify:** build command `npm run build`, publish directory `dist`.
- **Contact form:** without a key, the form opens the visitor's email app. To send messages straight to the inbox, create a [Resend](https://resend.com) account with the address that should receive them, create a "Sending access" API key, and save it in Vercel as `RESEND_API_KEY` (Production, Sensitive). Redeploy, because the page reads it at build time. Until a domain is verified in Resend, messages can only go to the address the account was created with (`CONTACT_TO`, by default `devgio2026@gmail.com`). After that, set `CONTACT_FROM`. `CONTACT_PHONE` is optional and adds a phone number to the signature in those emails. The code is in `api/contact.js`.
- **Site address:** set the environment variable `VITE_SITE_URL` to the final address (for example `https://geovanycardoza.com`). Canonical links, the sitemap and link previews use it. Without it they use `https://geovany-portfolio.vercel.app`.

## Credits

- Brief and curriculum: Penn LPS Coding Boot Camp, University of Pennsylvania.
- [React](https://react.dev/), [React Router](https://reactrouter.com/), [Vite](https://vite.dev/), [Three.js](https://threejs.org/) and [Motion](https://motion.dev/).
- Testing: [Vitest](https://vitest.dev/) and [Testing Library](https://testing-library.com/).
- Fonts: [Bricolage Grotesque](https://fonts.google.com/specimen/Bricolage+Grotesque) and [Instrument Sans](https://fonts.google.com/specimen/Instrument+Sans), self-hosted through [Fontsource](https://fontsource.org/).

## License

© 2026 Geovany Cardoza Vélez. All rights reserved. The code is shared for review; please ask before reusing the design or content.

## Questions

- GitHub: [Geovany87](https://github.com/Geovany87)
- Email: devgio2026@gmail.com
