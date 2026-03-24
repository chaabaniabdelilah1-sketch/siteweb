# NexaFlow — Site agence (Next.js 14)

Application marketing pour une agence CRM / ERP / e-commerce : génération de leads, SEO, conformité cookies (RGPD), envoi d’e-mails via Resend.

## Stack

- Next.js 14 (App Router), TypeScript, Tailwind CSS
- React Hook Form + Zod (formulaire contact)
- Resend (e-mails transactionnels `/api/contact`)
- Framer Motion (animations)

## Démarrage

1. Copier `.env.example` vers `.env.local`
2. `npm install`
3. `npm run dev` → [http://localhost:3000](http://localhost:3000)

## Variables d’environnement

Voir `.env.example`. Points clés :

| Variable | Rôle |
|----------|------|
| `NEXT_PUBLIC_SITE_URL` | URL canonique (SEO, métadonnées, JSON-LD) |
| `NEXT_PUBLIC_CONTACT_EMAIL` | E-mail affiché sur le site |
| `RESEND_API_KEY` | Clé API [Resend](https://resend.com) |
| `EMAIL_FROM` | Expéditeur vérifié (ex. `NexaFlow <contact@votredomaine.com>`) |
| `CONTACT_TO_EMAIL` | Destinataire des messages du formulaire |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Google Analytics 4 (chargé **après** consentement cookies) |
| `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL` | iframe Maps (page contact) |
| `NEXT_PUBLIC_CALENDLY_URL` | iframe Calendly (page contact) |

Sans `RESEND_API_KEY` + `EMAIL_FROM` + `CONTACT_TO_EMAIL`, l’API contact répond encore `200` mais n’envoie pas d’e-mail (mode développement).

## Structure utile

- `app/` — pages, `opengraph-image.tsx` (OG dynamique), API `app/api/contact/route.ts`
- `components/` — layout, sections, `analytics/CookieConsent.tsx`, `realisations/PortfolioGrid.tsx`
- `content/` — données typées (`types.ts`, `marketing.ts`, `projects.ts`, `blog.ts`), export via `site-content.ts`
- `lib/env.ts` — variables typées ; `lib/email/send-contact-email.ts` — Resend ; `lib/structured-data.ts` — JSON-LD
- `app/legal/*` — politique confidentialité, CGU, cookies

## Scripts

- `npm run dev` — développement
- `npm run build` — build production
- `npm run start` — serveur production
- `npm run lint` — ESLint

## Déploiement (Vercel)

1. Importer le dépôt, définir les variables d’environnement (identiques à `.env.example` selon besoin).
2. Domaine personnalisé + HTTPS.
3. Vérifier le domaine d’envoi dans Resend pour `EMAIL_FROM`.
4. Google Search Console : soumettre `https://<domaine>/sitemap.xml`.

## Pistes d’évolution

Voir [PLAN-DEVELOPPEMENT.md](./PLAN-DEVELOPPEMENT.md) (CMS blog MDX/Sanity, lead magnets PDF, tests E2E, Sentry, etc.).
