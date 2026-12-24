# Next.js Product Engineer Portfolio

A single-page cinematic portfolio rebuilt in Next.js with:

- Framer Motion for UI choreography
- GSAP + ScrollTrigger for scroll-led reveal behavior
- React Three Fiber for a lightweight 3D hero scene
- EmailJS-ready contact handling through public environment variables

## Getting started

1. Install dependencies:
   `npm install`
2. Create your local environment file from `.env.example`
3. Start the app:
   `npm run dev`

## Environment variables

- `NEXT_PUBLIC_EMAILJS_SERVICE_ID`
- `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`
- `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`
- `NEXT_PUBLIC_CONTACT_EMAIL`
- `NEXT_PUBLIC_RESUME_URL`

If the EmailJS values are missing, the form stays visible and falls back to a clear direct-email message.

If `NEXT_PUBLIC_RESUME_URL` is missing, the site shows the built-in resume with Print / Save PDF.

## Cloudflare Pages

Cloudflare Pages publishes [tarangjain.pages.dev](https://tarangjain.pages.dev/) from
the `production` branch of [tarang369/portfolio](https://github.com/tarang369/portfolio/tree/production).
The old `main` branch is not the deployment target.

1. Switch to `production` and run `git pull --ff-only` before editing.
2. Run `npm run lint` and `npm run build:pages`. The static site is generated in `out/`.
3. Commit your changes and run `git push`. In the original checkout, `production` tracks
   `pages/production`; `origin` points to the separate portfolio-website repository.
4. Check the deployment in the Cloudflare Pages project `tarangjain`. Push a different
   branch to the connected repository for a preview instead of a production release.

Pages builds from the repository root with Node 22, `npm run build:pages`, and output
directory `out`. Configure the public variables above in both Preview and Production.
Do not commit `.env.local`, generated files, or deployment tokens.

## Main content source

Edit the portfolio content in:

- `src/lib/portfolio-content.js`

## Primary app files

- `src/app/layout.js`
- `src/app/page.js`
- `src/app/globals.css`
- `src/components/site/portfolio-page.jsx`
