# Elmahary Lab

An independent digital practice for **Abdulmalik Abduljeleel**, based in Lagos, Nigeria. The site explores practical work across quantitative analysis, video editing, and AI-assisted automation.

Built with Next.js App Router, React, and Tailwind CSS. The selected projects are concept studies; they do not represent shipped products or verified results.

## Quick Start

```bash
# Install dependencies
npm install

# Run locally
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Deploy free on Vercel

1. Push this folder to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub
3. Click **Add New Project** → import your repo
4. Click **Deploy**

You will get a free link like `elmahary-lab.vercel.app`

## Site

- Editorial homepage with studio introduction, capabilities, and four concept projects
- Case studies at `/insightflow`, `/clipforge`, `/autoops`, and `/pulsetrack`
- Responsive navigation, reduced-motion support, and custom inline-SVG project illustrations
- Contact via email and LinkedIn

## Content

Project descriptions and case-study content live in `src/lib/projects.ts`. Homepage sections live in `src/app/page.tsx`; shared layout styles live in `src/app/globals.css`.

The Next.js and Vercel configuration is unchanged.
