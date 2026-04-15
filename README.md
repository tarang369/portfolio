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

If `NEXT_PUBLIC_RESUME_URL` is missing, resume CTAs downgrade to an email request flow.

## Main content source

Edit the placeholder portfolio content in:

- `src/lib/portfolio-content.js`

## Primary app files

- `src/app/layout.js`
- `src/app/page.js`
- `src/app/globals.css`
- `src/components/site/portfolio-page.jsx`

## Branch setup completed

This workspace was initialized as a git repository and the rebuild work is on:

- `feature/next-portfolio-rebuild`
