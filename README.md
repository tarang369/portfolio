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

Use the existing `tarangjain` Pages project. Do not create a second project for the same address.

1. Run `npm ci`, then `npm run build:pages` from the repository root. This creates a static `out/` folder; `npm run build` remains a normal Next.js build.
2. For a Git-connected Pages build, set the build command to `npm run build:pages`, output directory to `out`, and configure the public variables above for Preview and Production. Local `.env.local` is not committed.
3. For a local upload, run `npx wrangler login` and `npx wrangler pages project list`. Confirm the account, project, and production branch before uploading. Public variables are bundled during the local build.
4. Preview using `npx wrangler pages deploy out --project-name tarangjain --branch portfolio-preview` only after confirming that `portfolio-preview` is not the production branch. Verify the preview before deploying the same output to the project's production branch.

Never upload the repository root or commit environment files. Only the contents of `out/` are intended for Pages.

## Main content source

Edit the portfolio content in:

- `src/lib/portfolio-content.js`

## Primary app files

- `src/app/layout.js`
- `src/app/page.js`
- `src/app/globals.css`
- `src/components/site/portfolio-page.jsx`
