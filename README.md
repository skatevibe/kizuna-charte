# Kizuna — Charte graphique

Charte graphique de [Kizuna](https://kizuna.games), Trading Card Game.

- **Charte en ligne** : https://skatevibe.github.io/kizuna-charte/ (source : `charte/charte.html`)
- **PDF** : `charte/charte.pdf`
- **Tokens CSS** : `charte/tokens.css`
- **Logos vectorisés** : `logos/` (logo sceau + KIZUNA sombre / clair / mono, wordmark, icône avatar, favicon, lignes de concentration)

## Mettre à jour

La charte est générée à partir de `brand.json`.

1. Modifier `sources/brand.template.json` (textes, couleurs) ou `sources/brand.css` (styles des démos).
2. `node sources/assemble.mjs` pour réécrire `brand.json`.
3. Relancer le build et le contrôle du skill charte-graphique : `build.mjs brand.json` puis `check.mjs brand.json --pdf charte/charte.pdf`.
4. `node sources/publier.mjs` pour copier la charte à la racine (URL sans `.html`).
