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

Remplir `phone` ou `email` dans `src/data/site.ts` fait apparaître la demande de devis dans l'en-tête, le menu, le pied de page et sous les réalisations. Le devis part par email, ou par téléphone s'il n'y a pas d'email. Le menu du téléphone et le pied de page affichent aussi le numéro et l'adresse. Tant que les deux sont à `null`, le site n'a aucun moyen de contact.

## Aperçus

Une adresse autre que `mitra-btp.com` (les aperçus Vercel, par exemple) demande aux moteurs de recherche de ne pas l'indexer. La règle est dans `next.config.ts`.
