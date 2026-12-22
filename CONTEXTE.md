# CONTEXTE.md — Simulation du système solaire 3D

> Fichier de contexte partagé (lu à chaque session). Le garder **court (< 200 lignes), dense et à jour** — chaque ligne consomme du contexte. Ne rien y mettre qui soit déductible du code ou de la doc. Versionné dans git, relu et affiné régulièrement.

## 1. Contexte projet

- **Nom** : SSAM — Solar System Animation Model
- **Objectif** : simulation 3D interactive du système solaire (Soleil + 8 planètes, orbites, rotation, UI de contrôle).
- **Stack** : HTML sémantique + CSS moderne + **Three.js** (ES modules) + **Vite** (dev server / build). Pas de framework (React/Vue) : vanilla JS modulaire.
- **Public cible** : navigateur desktop récent (WebGL2). Pas de support mobile prioritaire.
- **Langue du code et des commits** : anglais. Langue des échanges humains : français.

## 2. Architecture visée (clean code)

Structure en modules ES, séparation des responsabilités, pas d'état global :

```
index.html
vite.config.js
CONTEXTE.md
src/
  main.js               # point d'entrée : compose l'app, appelle app.start()
  config/
    constants.js        # unités, vitesses, tailles (échelle compressée pour lisibilité)
    planets.data.js     # données pures des planètes (nom, rayon, distance, périodes, couleur…)
  core/                 # moteur 3D réutilisable, indépendant du système solaire
    App.js              # orchestre renderer + scène + caméra + loop
    Renderer.js         # création du WebGLRenderer
    SceneManager.js     # scène, fond étoilé, fog
    CameraRig.js        # caméra + OrbitControls
    Loop.js             # requestAnimationFrame, delta time, pause/reprise
  world/                # le système solaire lui-même
    SolarSystem.js      # construit soleil + planètes + orbites à partir des data
    CelestialBody.js    # factory : sphère + matériau + anneau optionnel
    OrbitLine.js        # ellipse d'orbite (LineLoop)
  ui/
    Hud.js              # overlay DOM : titre, infos planète survolée
    Controls.js         # boutons pause / vitesse / focus / reset caméra
  styles/
    main.css            # variables CSS, layout, HUD
```

Règles d'architecture :

- **Un module = une responsabilité**, export nommé, pas de `export default` fourre-tout.
- **Pas de variable globale** (`window.x`). Les dépendances se passent par constructeur / paramètres.
- **Data-driven** : les planètes viennent de `planets.data.js` (objets purs), jamais de valeurs en dur dans la logique.
- **Pas de librairie externe** en dehors de `three` (et `vite` en dev). Pas de jQuery, pas de lodash.
- **Core vs World** : `core/` ne connaît pas le système solaire ; `world/` utilise `core/`. Dépendance à sens unique.

## 3. Conventions de code

- **ES modules** partout (`import` / `export`), fichiers en `PascalCase` pour les classes, `camelCase` pour le reste.
- **Classes** pour les composants à état (Renderer, Loop, SolarSystem…), **fonctions pures** pour le reste.
- **Nommage explicite** : `createRenderer(canvas)`, `buildOrbitLine(radius)`, jamais `init()` ou `doStuff()`.
- **Constantes** en `SCREAMING_SNAKE_CASE` dans `config/constants.js`.
- **CSS** : variables CSS (`--color-bg`, `--space-*`), BEM léger pour le HUD, pas de `!important`, pas d'ID pour le style.
- **HTML sémantique** : `<header>`, `<main>`, `<aside>`, `<button>` (pas de `<div>` cliquable).
- **Commentaires** : expliquer le *pourquoi*, pas le *quoi*. En anglais. Pas de commentaires de code mort.
- **Pas de code mort, pas de TODO oubliés** : un TODO doit avoir un ticket/une date.

## 4. Workflow de développement (bonnes pratiques Anthropic)

Pour chaque fonctionnalité :

1. **Explore** — lire le code existant concerné avant d'écrire quoi que ce soit.
2. **Plan** — proposer un plan court (fichiers touchés, ordre) avant d'implémenter.
3. **Tests** — quand une logique est testable (ex : conversion d'unités, calcul d'angle orbital), écrire le test d'abord (TDD). Tests unitaires avec **Vitest** pour `config/` et `world/` (logique pure).
4. **Code** — implémenter, faire tourner `npm run lint` et `npm run test`.
5. **Commit** — commit fréquent, message descriptif en **conventional commits** (`feat:`, `fix:`, `refactor:`, `chore:`, `docs:`), en anglais.
6. **Push** — pousser sur `origin main` régulièrement (le remote GitHub est déjà configuré).

## 5. Commandes

```bash
npm install        # installer les deps
npm run dev        # serveur Vite (HMR)
npm run build      # build de prod dans dist/
npm run preview    # servir le build
npm run lint       # ESLint
npm run format     # Prettier (write)
npm run test       # Vitest (run)
npm run test:watch # Vitest (watch)
```

## 6. Règles strictes

- Ne **jamais** éditer `dist/` ou `node_modules/` à la main.
- Ne **jamais** committer de secrets, tokens, ou `.env` (déjà dans `.gitignore`).
- Toujours lancer `lint` + `test` avant un commit ; le code doit passer.
- Pas de `console.log` de debug dans le code commité (utiliser un logger désactivable si besoin).
- Pas de dépendance ajoutée sans justification écrite dans le commit.
- Respecter la limite de performance : la scène doit tourner à 60 FPS sur machine moyenne (profiler avec `renderer.info` si doute).

## 7. Connaissances spécifiques au domaine (à ne pas réexpliquer)

- Échelle réelle stricte : tailles et distances partagent la même conversion (`AU_KM` et `UNITS_PER_AU` dans `config/constants.js`) ; les corps sont minuscules à vue d’ensemble, utiliser le zoom ou le focus.
- Orbites elliptiques avec excentricité approximative et Soleil à un foyer ; inclinaisons orbitales ignorées.
- Lumière : `PointLight` au centre (Soleil) + `AmbientLight` faible. Ombres activées sur le Soleil uniquement si perf OK.
- Caméra : `PerspectiveCamera` + `OrbitControls` (import depuis `three/addons/`).
- Raycasting pour la détection de survol des planètes (jamais de picking par coordonnées écran manuelles).

## 8. Hors périmètre (ne pas le proposer spontanément)

- Pas de backend, pas de base de données, pas d'authentification.
- Pas de textures réalistes téléchargées (on génère des matériaux procéduraux / couleurs unies au début).
- Pas de support IE, pas de polyfill.
- Pas de monorepo, pas de CI GitHub Actions (pour l'instant).
