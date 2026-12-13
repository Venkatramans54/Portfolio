# Venkatraman Portfolio

Personal portfolio site for Venkatraman Sundararajan, built as a React application with Vite and deployed to Vercel.

## Overview

This project is a single-page portfolio focused on experience, impact highlights, projects, and contact information. It is intentionally static and does not require a backend, API keys, or server-side rendering.

All content lives in one presentation-free JSON file (`data/portfolio.json`), so the same data can drive other portfolio designs or generate a resume document.

The UI uses motion, layered gradients, self-hosted fonts, and responsive sections to keep the site lightweight while still feeling polished.

## Features

- Responsive single-page portfolio layout
- Hero section with motion-driven visual treatment
- Headline impact stats strip
- Experience and skills section (timeline, toolkit, education)
- Projects section with outcomes, architecture flow and short case studies
- Contact footer with email, LinkedIn, GitHub and resume links
- Cursor-reactive atmosphere in Hero and Footer
- Scroll-aware navigation and back-to-top control
- Self-hosted `Poppins` fonts
- Static deployment-ready configuration for Vercel

## Tech Stack

### Core

- React 19
- Vite 7
- JavaScript (ES modules)

### UI And Styling

- Tailwind CSS 3
- Framer Motion
- React Icons

### Animation

- `smoothscroll-polyfill`

### Tooling

- PostCSS
- Autoprefixer

## Project Structure

```text
.
├── src/
│   ├── assets/         # Images, SVGs, logos, and local fonts
│   ├── components/     # Page sections and controls
│   ├── constants/      # Adapter: turns data/portfolio.json into what these components render
│   ├── lib/            # Small utility helpers
│   ├── App.jsx         # Main page composition
│   ├── index.css       # Global styles and custom effects
│   ├── main.jsx        # App entry point
│   └── style.js        # Shared layout utility strings
├── data/
│   ├── portfolio.json          # Single source of truth for all content
│   └── portfolio.schema.json   # JSON Schema for portfolio.json
├── scripts/
│   ├── validate-portfolio.mjs  # Checks ids, references, assets and icon names
│   └── generate-resume-md.mjs  # Writes Resume.md from portfolio.json
├── vercel.json         # Vercel build/output configuration
├── vite.config.js      # Vite config and bundle chunking
└── package.json        # Scripts and dependencies
```

## Local Setup

### Prerequisites

- Node.js 18+ recommended
- npm

### Install

```bash
npm install
```

### Start The Dev Server

```bash
npm run dev
```

By default, Vite serves the app locally at:

```text
http://localhost:5173/
```

## Available Scripts

### `npm run dev`

Starts the local development server with hot reload.

### `npm run build`

Creates the production build in `dist/`.

### `npm run preview`

Serves the production build locally for a final check.

### `npm run data:validate`

Checks `data/portfolio.json`: unique ids, metric and category references, image files that exist, icon names that the site knows, and balanced `**` markers. If `ajv` is installed it also validates against `data/portfolio.schema.json`.

### `npm run data:resume`

Writes a `Resume.md` with every detail from `data/portfolio.json`, including resume-only and web-only items. It is a generated file, so edit the JSON and not the markdown.

## Content Model

All content is managed in `data/portfolio.json`. Edit it there and run `npm run data:validate`.

It holds:

- profile, taglines and SEO text
- contact details and links
- headline metrics
- skills, grouped
- experience, with bullets grouped by category
- projects, with outcome, stack, architecture flow and case study
- education
- an empty `writing` list reserved for talks and posts

Conventions:

- Text uses `**bold**` markers for highlights.
- Icons are slugs (for example `nextdotjs`) and images are file names under `src/assets`. The site resolves them in `src/constants/iconMap.js` and `src/constants/assetMap.js`.
- `channels` (`web`, `resume`) say where an item belongs. Leave it out for both.
- `variants.resume` holds the resume wording when it differs from the site wording.
- Dates are `YYYY-MM`. Use `null` as the end date for a current role.

`src/constants/index.js` is a thin adapter that reads the JSON and builds the shapes the components use. Change it only to change presentation. A new icon needs one line in `iconMap.js`, and a new image needs one line in `assetMap.js`.

Navigation links are defined in the adapter because they describe this one-page layout, not the content.

## Styling Notes

- Global styles live in `src/index.css`
- Tailwind utility classes are used throughout components
- `Poppins` is self-hosted from `src/assets/fonts`
- Motion and visual polish are handled with Framer Motion and layered CSS gradients

## Build And Deployment

### Production Build

```bash
npm run build
```

### Vercel Deployment

This repo is configured for static deployment on Vercel.

`vercel.json` uses:

- framework: `vite`
- build command: `npm run build`
- output directory: `dist`

For most cases, you can import the GitHub repository into Vercel and deploy without additional configuration.

## Environment Variables

This project currently does not require environment variables.

There are no API keys or backend secrets required for the portfolio to run.

## Notes

- The site is designed to be fully static
- Fonts are served locally instead of loading from Google Fonts at runtime

## License

This repository is for personal portfolio use unless you choose to add a separate license.
