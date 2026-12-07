# Geovany Cardoza: Developer Portfolio

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-0.187-000000?logo=threedotjs&logoColor=white)
![Paper.js](https://img.shields.io/badge/Paper.js-0.17-5A9E4B)

## Description

My portfolio as a full stack developer. It is a React single-page application built on the portfolio brief from the **Penn LPS Coding Boot Camp** at the University of Pennsylvania (Full-Stack Web Development, 2020), and it shows client work that is live on the web.

- **Motivation:** show employers and clients real, deployed work, each with its live site, its code and a recording of it in use.
- **Why I built it:** to rebuild the course's React portfolio with what I have learned since, using real projects.
- **Problem it solves:** in one place, a visitor can see who I am, what I have built, how to contact me and my resume.
- **What I learned:**
  - Turning a photo into a Three.js point cloud with a custom shader, and stopping it when it is off screen.
  - Simulating a row of springs in Paper.js and redrawing only while something moves.
  - Loading heavy libraries with `import()` so the page text arrives first.
  - Routing with React Router, so sections change without a page reload.

![The About page: a portrait made of dots beside the headline](public/images/portfolio-desktop.jpg)

## Table of Contents

- [User Story](#user-story)
- [Acceptance Criteria](#acceptance-criteria)
- [Installation](#installation)
- [Usage](#usage)
- [Project Structure](#project-structure)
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
| The developer's name and navigation with About Me, Portfolio, Contact and Resume, with the current section highlighted | `Header.jsx` and `Navigation.jsx`. The current link is bold, and the Paper.js line rises under it. |
| Clicking a title loads that section without a page reload | React Router routes in `main.jsx` |
| About Me is the default section on first load | the index route `/` |
| About Me has a recent photo and a short bio | `pages/About.jsx` |
| Portfolio shows titled images of applications, linking to the deployed app and its GitHub repo | `pages/Portfolio.jsx` and `components/Project.jsx` |
| Contact has name, email and message, with required-field and email-format validation | `pages/Contact.jsx` and `utils/helpers.js` |
| Resume has a link to download the resume and a list of proficiencies | `pages/Resume.jsx` and `public/Geovany-Cardoza-Resume.pdf` |
| The footer has GitHub, LinkedIn and a third profile | `components/Footer.jsx` (GitHub, LinkedIn and email) |

The course asks for six applications. This portfolio shows only real, finished work: three client sites plus this portfolio. More will be added as they ship.

## Installation

You need [Node.js](https://nodejs.org/) 20 or newer.

```bash
git clone https://github.com/Geovany87/geovany-portfolio.git
cd geovany-portfolio
npm install
npm run dev
```

Open http://localhost:5173.

## Usage

- `npm run dev` starts the development server.
- `npm run build` builds the site into `dist/`.
- `npm run preview` serves the built site at http://localhost:4173.

To change any text, project or link, edit `src/utils/data.js`. Colors and fonts are at the top of `src/index.css`.

To add a project, add an object to the `projects` array in `data.js`, then put its screenshot in `public/images/` and any videos in `public/videos/`.

To update the resume PDF, edit the resume data, open `/resume` in Chrome, print it, and choose **Save as PDF**. Save the file as `public/Geovany-Cardoza-Resume.pdf`.

## Project Structure

```
public/
  images/                 Photo and project screenshots
  videos/                 Project recordings (H.264, no audio)
  Geovany-Cardoza-Resume.pdf
src/
  components/
    Header.jsx            Name and navigation, on every page
    Navigation.jsx        The four sections and the Paper.js spring line
    Project.jsx           One project, repeated for each piece of work
    Footer.jsx            GitHub, LinkedIn and email, on every page
    PortraitField.jsx     The Three.js portrait on the About page
    Icons.jsx             Inline SVG icons
  pages/
    About.jsx             Bio, photo, and what the boot camp taught
    Portfolio.jsx
    Contact.jsx
    Resume.jsx
    NotFound.jsx
  utils/
    data.js               Every word and link on the site
    helpers.js            Email check and reduced-motion check
    three-lite.js         Only the Three.js parts that are used
  App.jsx                 Header, content, footer
  main.jsx                Routes
  index.css               Mobile-first styles (600, 900 and 1200 px steps)
```

## Projects Shown

| Project | Live | Code |
| --- | --- | --- |
| Maris Nails Studio | [marisnailstudio.com](https://www.marisnailstudio.com/) | [marisstudio](https://github.com/Geovany87/marisstudio) |
| Blooming Grace Studio | [blooming-grace-site.vercel.app](https://blooming-grace-site.vercel.app/) | [blooming-grace-site](https://github.com/Geovany87/blooming-grace-site) |
| Blessed Bakes | [blessed-bakes-site.vercel.app](https://blessed-bakes-site.vercel.app/) | [blessed-bakes-site](https://github.com/Geovany87/blessed-bakes-site) |
| This portfolio | this site | [geovany-portfolio](https://github.com/Geovany87/geovany-portfolio) |

## Deployment

- **Vercel:** import the repository. Vercel detects Vite, and `vercel.json` sends every route to `index.html`.
- **Netlify:** build command `npm run build`, publish directory `dist`. `public/_redirects` does the same job as `vercel.json`.

## Credits

- Brief and curriculum: Penn LPS Coding Boot Camp, University of Pennsylvania.
- [React](https://react.dev/), [React Router](https://reactrouter.com/), [Vite](https://vite.dev/), [Three.js](https://threejs.org/) and [Paper.js](http://paperjs.org/).
- Fonts: [Bricolage Grotesque](https://fonts.google.com/specimen/Bricolage+Grotesque) and [Instrument Sans](https://fonts.google.com/specimen/Instrument+Sans), self-hosted through [Fontsource](https://fontsource.org/).

## License

© 2026 Geovany Cardoza. All rights reserved. The code is shared for review; please ask before reusing the design or content.

## Questions

- GitHub: [Geovany87](https://github.com/Geovany87)
- Email: devgio2026@gmail.com
