# Yousif Amr Portfolio

A personal portfolio presenting Yousif Amr's software engineering projects, experience, technical skills, and contact information, with tailored views for clients and recruiters.

## Stack

Vite, React 19, TypeScript, Tailwind CSS, and Framer Motion.

## Scripts

- `npm install` — install dependencies
- `npm run dev` — start the development server
- `npm run typecheck` — run strict TypeScript type-checking (`tsc --noEmit`)
- `npm run build` — run type-checking, production client & SSR builds, and static prerendering
- `npm run lint` — run ESLint

## Environment Variables

See [`.env.example`](./.env.example) for local `.env.local` and Vercel configuration:

- `VITE_WEB3FORMS_ACCESS_KEY` — public Web3Forms key for contact form delivery
- `VITE_SITE_URL` — optional canonical origin override (defaults to `https://yousifamr.com`)
- `REFERRAL_CODES_JSON` — **server-only** JSON map of referral codes to discount percentages for `/api/validate-referral` (never prefix with `VITE_`)
