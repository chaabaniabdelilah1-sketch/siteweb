# Plan de développement — Site NexaFlow

Ce document liste ce qui est **déjà en place**, ce qui **reste à développer** ou à améliorer, et des pistes de **priorisation**. Il s’appuie sur la spec `monfichier.md` et sur l’état actuel du code.

---

## 1. Déjà livré (MVP marketing)

- Structure Next.js 14 (App Router), pages principales (accueil, services, réalisations, blog, contact, à propos, processus).
- Layout responsive (header, footer, thème clair/sombre, bouton WhatsApp flottant).
- Formulaire de contact qualifié + validation (React Hook Form + Zod) + route API `/api/contact` (validation, honeypot, limitation simple).
- SEO de base : métadonnées, sitemap, robots, manifest, JSON-LD partiel.
- Contenu marketing en données locales (`content/site-content.ts`).

---

## 2. À développer — priorité haute

| Élément | Description |
|--------|-------------|
| **Envoi réel des leads** | Brancher l’API contact à un service (Resend, Brevo, SendGrid, Mailgun) ou webhook CRM pour recevoir les emails / créer les tickets. |
| **Variables d’environnement** | Finaliser `NEXT_PUBLIC_SITE_URL`, domaine canonique, email de destination ; documenter dans `.env.example`. |
| **Contenu réel** | Remplacer textes / chiffres / témoignages / études de cas par les infos définitives de l’agence (nom, logo, adresse, numéro WhatsApp). |
| **Images & assets** | Ajouter logos clients, captures d’écran portfolio, image Open Graph (`/og-default.jpg` ou équivalent), favicon cohérent. |
| **Page légale** | Mentions légales, politique de confidentialité / cookies (RGPD), lien dans le footer. |

---

## 3. À développer — priorité moyenne

| Élément | Description |
|--------|-------------|
| **Filtres portfolio** | `monfichier.md` prévoit filtres par type (CRM / ERP / E-commerce) et par secteur sur `/realisations`. |
| **Mega-menu Services** | Sous-menu desktop détaillant les 3 offres (comme dans la spec). |
| **Blog & CMS** | MDX local, ou intégration Sanity / Contentful / Strapi pour publier sans redéployer. |
| **Ressources téléchargeables** | PDF checklist, guide ERP, modèle cahier des charges (hébergement + formulaire lead magnet). |
| **Carte & prise de RDV** | Embed Google Maps (adresse réelle) + lien Calendly (ou équivalent) sur la page contact. |
| **Analytics & suivi** | Google Analytics 4 + (optionnel) Hotjar / Clarity, chargés de façon conforme RGPD (cookie banner si besoin). |
| **JSON-LD enrichi** | `Service` par page service, `BreadcrumbList` sur toutes les pages, `Article` sur chaque article de blog, `FAQPage` si FAQ ajoutée. |

---

## 4. À développer — priorité basse / évolution produit

| Élément | Description |
|--------|-------------|
| **Authentification** | Espace client ou admin uniquement si besoin (NextAuth, Clerk, etc.) — hors scope MVP actuel. |
| **Calculateur ROI** | Outil interactif mentionné dans `monfichier.md` (page dédiée + logique métier). |
| **Internationalisation** | Version FR/FR+MA/EN selon ciblage (next-intl ou équivalent). |
| **Tests automatisés** | Tests unitaires (validation formulaire), tests API (route contact), tests E2E (Playwright) sur parcours critiques. |
| **Observabilité** | Logs structurés (Vercel / Sentry) pour erreurs API et soumissions échouées. |

---

## 5. Qualité, performance, sécurité (itérations)

- Revoir la **Content-Security-Policy** dans `next.config.mjs` quand des scripts tiers (GA, maps) seront ajoutés.
- Auditer les **dépendances** (`npm audit`) et planifier montée de version Next.js si vulnérabilités signalées.
- Mesurer **Core Web Vitals** (LCP, CLS, INP) après déploiement et optimiser images / polices / bundles.
- Renforcer l’**anti-spam** contact (Turnstile / reCAPTCHA, rate limiting par IP plus robuste côté edge ou middleware).

---

## 6. Contenu & marketing (hors code pur)

- Rédaction longue des pages services (150–200 mots intro + sections détaillées).
- Études de cas complètes avec chiffres vérifiables.
- Stratégie SEO : mots-clés par page, maillage interne, blog régulier.
- Profils Google Business / réseaux sociaux alignés avec le site.

---

## 7. Suggestion d’ordre de travail

1. Contenu + branding + env + envoi email des leads.  
2. Légal (RGPD) + analytics + cookie consent si nécessaire.  
3. Filtres portfolio + cartes + Calendly.  
4. CMS blog + lead magnets.  
5. Fonctionnalités avancées (ROI, auth, i18n) selon budget.

---

*Document à mettre à jour à chaque sprint ou livraison majeure.*
