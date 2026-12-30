# Mitra BTP

Site de Mitra BTP, pose de carrelage, de faïence et de sols PVC en Île-de-France.

Next.js (App Router), TypeScript, Tailwind CSS v4 et pnpm.

## Lancer le site

```bash
pnpm install
pnpm dev
```

## Vérifier

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build && pnpm test:e2e
```

La première fois, `pnpm exec playwright install chromium` installe le navigateur des tests.

## Modifier le contenu

- `src/data/site.ts`, le nom, la description, les coordonnées et les informations légales. Un champ à `null` ne s'affiche pas sur le site, et les mentions légales indiquent qu'il reste à compléter. Elles restent hors de Google tant qu'il en manque un.
- `src/data/gallery.ts`, les photos des réalisations.
- `src/data/projects.ts`, les chantiers et les logos.
- `src/images/`, les images. Next.js les compresse et les redimensionne tout seul.

## Afficher un contact

Remplir `phone` et `email` dans `src/data/site.ts` les affiche dans le pied de page et dans le menu du téléphone, avec un bouton de devis qui écrit par email, ou appelle s'il n'y a pas d'email.

## Recevoir les demandes de devis

Le formulaire du pied de page, sur ordinateur, envoie un email par [Resend](https://resend.com). Copier `.env.example` en `.env.local` et le remplir, puis ajouter les mêmes variables chez l'hébergeur. Sans elles, le formulaire affiche que la demande n'est pas partie.

Un champ invisible écarte les robots simples. Avant la mise en ligne, ajouter une limite de requêtes sur `/api/contact` dans le pare-feu de l'hébergeur.

## Aperçus

Une adresse autre que `mitra-btp.com` (les aperçus Vercel, par exemple) demande aux moteurs de recherche de ne pas l'indexer. La règle est dans `next.config.ts`.
