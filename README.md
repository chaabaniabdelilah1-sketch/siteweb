# Site Agence SaaS (MVP marketing)

Application Next.js 14 pour une agence CRM/ERP/E-commerce, orientee generation de leads.

## Stack
- Next.js 14 (App Router), TypeScript, Tailwind CSS
- Framer Motion pour micro-animations
- React Hook Form + Zod pour validation formulaire

## Lancer en local
1. Copier `.env.example` vers `.env.local`
2. Installer les dependances:
   - `npm install`
3. Demarrer:
   - `npm run dev`

## Scripts
- `npm run dev` : serveur de dev
- `npm run build` : build production
- `npm run start` : serveur production
- `npm run lint` : lint

## Architecture
- `app/` pages principales + route API `app/api/contact/route.ts`
- `components/` layout, sections, formulaire
- `content/site-content.ts` donnees marketing V1
- `lib/` configuration site, SEO, validation

## Mapping monfichier.md -> implementation
- Accueil Hero/Stats/Solutions/Temoignages/CTA: `app/page.tsx`, `components/sections/HomeSections.tsx`
- Services CRM/ERP/E-commerce: `app/services/*/page.tsx`
- Realisations + detail: `app/realisations/page.tsx`, `app/realisations/[slug]/page.tsx`
- A propos: `app/a-propos/page.tsx`
- Processus: `app/processus/page.tsx`
- Blog + article: `app/blog/page.tsx`, `app/blog/[slug]/page.tsx`
- Contact & devis: `app/contact/page.tsx`, `components/forms/ContactForm.tsx`, `app/api/contact/route.ts`
- SEO technique: `lib/seo.ts`, `app/sitemap.ts`, `app/robots.ts`, `public/manifest.webmanifest`

## Deploiement (Vercel)
1. Creer un projet Vercel et connecter le repo.
2. Definir les variables d'environnement (`.env.example`).
3. Lancer un premier deploiement.
4. Configurer domaine custom + HTTPS.
5. Soumettre `https://votre-domaine/sitemap.xml` dans Google Search Console.
This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.
