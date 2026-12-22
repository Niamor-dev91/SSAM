# SSAM — Solar System Animation Model

Simulation 3D interactive du système solaire dans le navigateur : le Soleil, les 8 planètes et la Lune de la Terre, avec orbites, rotations et commandes de caméra.

Construit avec **Three.js**, **Vite** et **JavaScript modulaire**, sans framework.

**Démo en ligne :** [Ouvrir la simulation sur GitHub Pages](https://niamor-dev91.github.io/SSAM/).

## Fonctionnalités

- Soleil, 8 planètes et Lune de la Terre avec textures
- Orbites elliptiques et rotations calculées à partir des périodes orbitales et de rotation
- Caméra orbitale avec zoom, déplacement et suivi des astres
- Informations affichées au survol : rayon, demi-grand axe et période orbitale
- Focus caméra cyclé avec la barre Espace ou le bouton Focus next
- Pause/reprise, vitesses de simulation de 1× à 100 000× et réinitialisation de la caméra

## Stack technique

- [Three.js](https://threejs.org/) pour le rendu 3D
- [Vite](https://vite.dev/) pour le serveur de développement et le build
- JavaScript en modules ES, sans framework
- ESLint, Prettier et Vitest pour le lint, le formatage et les tests

## Prérequis

- Node.js et npm
- Un navigateur récent compatible WebGL2

## Installation

```bash
npm install
npm run dev
```

Ouvrir ensuite l’URL affichée par Vite dans le navigateur (par défaut `http://localhost:5173`).

## Utilisation

- **Souris** : glisser pour orbiter autour de la scène, molette pour zoomer, bouton droit pour déplacer la vue
- **Flèches du clavier** : déplacer la caméra
- **Survol d’un astre** : afficher ses informations
- **Barre Espace** : faire défiler les focus caméra (Soleil, planètes, puis Lune de la Terre)
- **Bouton Focus next** : alternative tactile à la barre Espace sur smartphone
- **Boutons du bas** : pause/reprise, vitesse de simulation et réinitialisation de la caméra
- **Échelle réelle** : les astres sont minuscules à vue d’ensemble ; utilise le zoom ou le bouton Focus next pour les approcher

## Scripts

| Commande | Description |
| --- | --- |
| `npm run dev` | Lancer le serveur de développement avec rechargement à chaud |
| `npm run build` | Générer la version de production dans `dist/` |
| `npm run preview` | Servir localement le build de production |
| `npm run lint` | Vérifier le code avec ESLint |
| `npm run format` | Formater les fichiers avec Prettier |
| `npm run test` | Lancer les tests Vitest |
| `npm run test:watch` | Lancer les tests Vitest en mode surveillance |

## Structure du projet

```text
src/
  config/     # Constantes et données des astres
  core/       # Moteur 3D : renderer, scène, caméra, boucle de rendu
  world/      # Système solaire : corps célestes et orbites
  ui/         # Interface : HUD, contrôles et sélection à la souris
  styles/     # Styles CSS
public/
  textures/   # Textures du Soleil, des planètes et de la Lune
```

## Licence

Aucune licence n’a encore été choisie pour ce projet.
