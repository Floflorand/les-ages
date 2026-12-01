# Les Âges : journal du projet

> Historique de ce qui a été fait, version par version. Ce fichier sert de mémoire : il n'est **pas** à coller dans chaque conversation.
> Pseudo GitHub : Floflorand. Dépôt : https://github.com/Floflorand/les-ages
> Jeu en ligne : https://floflorand.github.io/les-ages/

---

## Conversation 1 : cadrage (avant l'étape 0)

### Besoin
Jeu de développement de ville en 3D sans publicité ni achat, pour usage personnel uniquement (ni vente, ni diffusion). Jouable sur iPhone 11, léger, si possible hors ligne.

### Choix techniques
- **PWA** en 3D (Three.js), ajoutée à l'écran d'accueil depuis Safari.
- Pas d'app iOS native : il faudrait un Mac, Xcode et un compte développeur payant, ou une app à resigner tous les 7 jours.
- Hébergement sur **GitHub Pages** (gratuit, HTTPS, dépôt public, mais l'adresse n'est connue de personne).
- **Hors ligne** : un service worker met les fichiers en cache. Three.js est inclus localement.
- **Pas de build** : JavaScript simple en modules ES, sans framework.
- **Performances** : low-poly, géométries instanciées, peu de lumières, 30 à 60 fps, réglage de qualité bas/moyen/haut.
- **Poids** : moins de 20 Mo. Assets générés par le code ou packs CC0 (par exemple Kenney).
- **Écran** : mode portrait, commandes 100 % tactiles, boutons de 44 px minimum.
- **Sauvegarde** : automatique en local, export et import d'un fichier, format versionné.
- Limites signalées : Copilot ne peut pas tester sur le téléphone, effacer les données de Safari efface la sauvegarde, un « SimCity » complet demande beaucoup d'itérations.

### JavaScript plutôt que Python
- Safari n'exécute nativement que JavaScript.
- Options Python écartées :
  - Pyodide et pygbag : trop lourds et lents ;
  - Kivy et BeeWare : il faut un Mac ;
  - Pythonista : 3D trop limitée.
- Principales différences avec Python : `{ }`, `let`/`const`, `===`, `this`/`self`, tableaux `[]` et objets `{}`, `true`/`false`/`null`.
- La 3D est isolée dans des fichiers à part et expliquée dans les grandes lignes. Point d'attention : risque de confusion de syntaxe avec le TOSA Python.
- Décision : JavaScript, avec un code compréhensible (section « Apprentissage » des instructions).

### Concept initial
- Construction tranquille avec de l'enjeu : pertes partielles (famine, froid, incendie, épidémie, pillage), retour en arrière possible pour terminer un développement inachevé, jamais de perte totale sans avertissement.
- Attaques ennemies **optionnelles** (phases de type tower defense, désactivables).
- Âges : Préhistoire → Antiquité → Moyen Âge → Renaissance → Ère industrielle → Ère moderne → Ère technologique.
- Premier objectif : survivre (s'abriter du froid et de la pluie, se nourrir).
- Population et hérédité : âge, sexe, parents, conjoint, enfants, 4 ou 5 traits notés de 0 à 100 (moyenne des parents + variation), métiers favorisés par certains traits, consanguinité calculée sur 2 ou 3 générations, indicateur de diversité, attirer des étrangers (commerce, alliances, nomades, réputation). Au-delà d'un seuil de population : simulation agrégée. Interface : liste des habitants + fiche individuelle, arbre généalogique plus tard.

### Étape 0 (mise en place)
- Projet Copilot « Sim » créé avec ses instructions.
- Compte GitHub (e-mail perso, double authentification), dépôt public `les-ages` avec un README.

---

## Conversation 2 : v0.1 « squelette technique » ✅

| Étape | Détail |
|---|---|
| Git | Non installé (`git --version` non reconnu) → Git for Windows 2.56.1, options par défaut |
| Clonage | VS Code : Ctrl+Shift+P → Git: Clone → `https://github.com/Floflorand/les-ages.git` → `Documents\GitHub\les-ages` |
| index.html | Page minimale (titre, « Version 0.1 »). Test local par Reveal in File Explorer + double-clic (pas de Live Server) |
| Premier commit | « Création du squelette HTML de la v0.1 ». Erreur user.name → `git config --global user.name "Floflorand"` + `user.email` |
| Premier push | Sync Changes. Git Credential Manager, bouton « Authorize » grisé → Ctrl+F5 |
| GitHub Pages | Settings → Pages → Deploy from a branch → main, / (root) |
| PWA | `manifest.json`, icône générée par Copilot (`icons/icon-1024.png`, 1024×1024), `apple-touch-icon`, `service-worker.js` (cache `les-ages-v0.1`, 4 fichiers, Internet d'abord), enregistrement du service worker dans index.html |
| Deuxième commit | « Ajout du support PWA pour la v0.1 » |
| iPhone | Safari → Partager → Sur l'écran d'accueil. Ouverture, mode standalone et icône OK. Mode avion OK |
| PC | F12 → Application : service worker actif, cache `les-ages-v0.1` correct |

Non fait par rapport à la feuille de route initiale de la v0.1 : **compteur fps**.

Notions vues : cloner, stage, commit (local), Sync = pull + push.

---

## Conversation 3 : v0.2 « placement, suppression, sauvegarde » ✅ + conception

Décision du joueur : la caméra tactile (pincement, déplacement, rotation) est intégrée dès la v0.2.

### Étapes
| # | Contenu | Fichier(s) |
|---|---|---|
| 1 | Three.js **r187** : `three.module.js` + `three.core.js` (dossier `build`) + `OrbitControls.js` (`examples/jsm/controls`) | `lib/` |
| 2 | Scène, caméra (60°, position 8,8,8), renderer, terrain vert, fond bleu | `game.js` (nouveau), `index.html` |
| 2.5 | Serveur local `uv run python -m http.server 8000` (`python` seul non reconnu) | — |
| 3 | OrbitControls + boucle `animate()` / `setAnimationLoop` | `game.js` |
| 4 | `GridHelper` | `game.js` |
| 5 | Lumières (Ambient 1.5, Directional 2 en 5,10,5), `MeshStandardMaterial` | `game.js` |
| 6 | Raycaster : clic → case | `game.js` |
| 7 | `buildingTypes`, `createBuilding()` | `game.js` |
| 8 | Clic seulement si déplacement ≤ 5 px entre `pointerdown` et `pointerup` | `game.js` |
| 9 | `occupiedCells` (Set `"x,z"`), `getBuildingCells`, `canBuild`, `occupyBuildingCells` | `game.js` |
| 10 | `onWindowResize` | `game.js` |
| 11-12 | `grandeMaison` 2×2. Taille `width - 0.2`, centrage `gridX - gridWidth/2 + width/2` | `game.js` |
| 13 | `gridWidth` / `gridDepth` à la place des valeurs codées en dur (idée du joueur) | `game.js` |
| 14 | Liste `buildings` `{type, gridX, gridZ, mesh}` | `game.js` |
| 15 | Démolition : `getBuildingAt`, `freeBuildingCells`, `removeBuilding` | `game.js` |
| 16 | Boutons Construire / Démolir (`#toolbar`, `setMode`, clic droit ignoré) | `index.html`, `game.js` |
| 17 | Sauvegarde `localStorage` (`les-ages-save`) : `saveGame` / `loadGame` | `game.js` |
| 18 | Service worker v0.2 (fichier entièrement réécrit) | `service-worker.js` |
| 19 | Commit « v0.2 : scène 3D, caméra, construction, démolition, sauvegarde locale » + Sync | — |
| 20 | Tests iPhone : tout est OK, y compris la **mise à jour de la PWA déjà installée** | — |

### Bugs et solutions
| Symptôme | Solution |
|---|---|
| `Python was not found` | `uv run python -m http.server 8000` |
| `Failed to resolve module specifier "three"` | Dans `lib/OrbitControls.js` : `from 'three'` → `from './three.module.js'` |
| Carte disparue à la réouverture | GitHub Pages était encore en v0.1, ou le serveur local était arrêté |
| Bâtiments décalés par rapport au clic | CSS `canvas { display:block; position:fixed; top:0; left:0; }` |
| Bâtiment 2×2 mal centré | Nouvelles formules de taille et de position |
| Décalage avec F12 ouvert | `onWindowResize` |
| Construction pendant une rotation | Seuil de 5 px |
| Bouton Démolir sans effet | Accolade en trop (trouvée par le joueur) |

### Notions vues
Scène / caméra / renderer, Mesh = géométrie + matériau, axes X/Y/Z, position = centre de l'objet, matériaux Basic et Standard, boucle de rendu, modules ES, Raycaster, `Set`, `for...of`, gabarits `` `${}` ``, `getElementById`, `classList.toggle`, fonctions fléchées, `map`, `JSON.stringify` / `parse`, `try/catch`, `localStorage`, cycle du service worker (`install` / `activate` / `fetch`, `skipWaiting`, `clients.claim`), séparation des données et de l'affichage.

### Conception
Conception complète validée → voir `docs/conception.md`.
