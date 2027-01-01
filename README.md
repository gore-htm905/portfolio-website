# Vedant Gore — Portfolio

A responsive, light-theme portfolio built with the Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, Lucide icons, and React Three Fiber. The visual direction uses an off-white canvas, indigo/violet/cyan accents, glass panels and an interactive 3D systems illustration.

## Run locally

Requirements: Node.js 18.17 or newer and npm.

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. For a production build:

```bash
npm run typecheck
npm run lint
npm run build
npm start
```

## Project structure

```text
src/
├── app/
│   ├── globals.css          Light-theme design system and responsive styling
│   ├── layout.tsx           SEO metadata, viewport and root layout
│   └── page.tsx             Home page section composition
├── components/
│   ├── 3d/HeroCanvas.tsx    React Three Fiber technology visualization
│   ├── layout/              Navbar and footer
│   ├── sections/            Hero, About, Skills, Projects, Journey, Profiles, Contact
│   └── ui/                  GlassCard and SectionHeading primitives
├── data/portfolioData.ts    Centralized typed profile, links, projects and experience
└── lib/utils.ts             Small class-name helper
public/
├── favicon.svg
├── images/                  Add vedant-profile.jpg here
└── resume/                  Add the actual resume PDF here
```

## Personalise the site

Most content is centralised in `src/data/portfolioData.ts`.

- **Profile photo:** add `public/images/vedant-profile.jpg` and wire it into the hero if you want a portrait instead of the 3D visual.
- **Resume:** add the real file at `public/resume/Vedant_Gore_Resume.pdf`, then set `personalInfo.resumeUrl` to `/resume/Vedant_Gore_Resume.pdf`. The CTA is intentionally disabled until the file exists.
- **Social profiles:** edit `personalInfo.socialLinks` in the data file.
- **Projects:** edit the `projects` array. Live demo buttons only appear for entries with `liveUrl`.
- **Experience, leadership, education and skills:** edit the corresponding arrays in the same file.
- **Design:** colors and layout are in `src/app/globals.css`; extended utility tokens are in `tailwind.config.ts`.

The links and claims in the initial data were supplied in the project brief. Please personally confirm URLs, project descriptions, dates, titles and metrics before publishing; this implementation does not independently certify them. The live demo and repository URLs are links exactly as provided in that brief.

## Contact form

The form intentionally uses a `mailto:` link. Submitting opens the visitor's configured email app with the message prefilled; the site does not store or send the message itself. If you want a server-backed form later, connect an endpoint or service and update `src/components/sections/Contact.tsx`.

## Deployment

This is a standard Next.js app. It can be deployed to Vercel by importing the repository, or to another Node-compatible host using `npm run build` and `npm start`. Set the production URL in deployment settings if you later add canonical/Open Graph image metadata.

No photograph or resume PDF was included in the supplied project files, so neither is fabricated. The avatar path is currently configured for an optional future photo; the resume CTA stays disabled until an actual PDF is added.
