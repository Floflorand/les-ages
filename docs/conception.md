# Les Âges : document de conception

> Version 2.1 : fusion du concept initial (conversation 1) et de la conception de la v0.2 (conversation 3). Les contradictions sont tranchées.
> En cas de contradiction avec un document plus ancien, **c'est ce document qui l'emporte**.
> Les chiffres sont des valeurs de départ, ajustables en jouant.

---

## 1. Vision et principes

Jeu de construction de village en 3D low-poly, pour usage personnel uniquement : ni vente, ni diffusion, ni publicité, ni achat. C'est une PWA jouable sur iPhone 11, hors ligne. Le même village traverse l'Histoire.

- **Toujours quelque chose à faire**, en session de 15 minutes comme en longue partie.
- **Le temps s'arrête quand l'appli est fermée** : pas de production hors ligne.
- **Vrai sentiment de progression** : au début, les dégâts sont lourds, mais tout se reconstruit vite et pour pas cher. Plus tard, le village résiste de mieux en mieux.
- **Pas de défaite totale** : un noyau survit toujours. Les pertes sont partielles et annoncées.
- **Dépendances** : il faut parfois revenir en arrière pour terminer un développement inachevé avant d'avancer.
- **Premier objectif** : survivre, c'est-à-dire s'abriter du froid et de la pluie et se nourrir (cueillette, chasse, feu, huttes).
- **Surprises** : le joueur découvre une partie du contenu en jouant (section 11).

## 2. Le temps
| Paramètre | Valeur |
|---|---|
| 1 an de jeu à ×1 | 5 min réelles (à ajuster) |
| Vitesses | Pause, ×1, ×2 |
| Appli fermée | Temps arrêté |

Technique : une **horloge à tics** séparée de l'affichage. Production, vieillissement, événements et expéditions avancent tous à ce rythme.

## 3. Ressources et production
- Au départ : bois, nourriture, pierre. D'autres ressources arrivent avec les âges ou l'exploration.
- Construire coûte des ressources. Le stock est affiché en permanence.
- `production = base × bonus du leader × nombre de travailleurs × modificateurs (confort, météo, maladie…)`

## 4. Population
### 4.1 Villageois simples
Ils n'ont **pas de traits**. Ils travaillent, se logent et mangent. Ils peuvent être plusieurs milliers en fin de partie.

### 4.2 Leaders
- Quelques dizaines au maximum.
- **Seuls les leaders ont des traits.** Le concept initial donnait des traits à chaque habitant : c'est abandonné.
- Les traits donnent des bonus, par exemple des prédispositions à certains métiers ou bâtiments. Seul le principe est fixé : la liste viendra plus tard et restera dans les fichiers de données.
- Hérédité : un enfant de leaders reçoit la moyenne des traits de ses parents, plus une variation aléatoire.
- On obtient des leaders de trois façons : par des événements, avec une faible probabilité à l'arrivée d'un nouveau villageois, ou par naissance.
- Un leader est affecté à un bâtiment ou à une expédition.

### 4.3 Cycle de vie et familles
- Enfance → adulte → vieillesse → mort. L'espérance de vie progresse avec les âges et les services.
- Couples et naissances selon l'état du village (nourriture, logement, bonheur).
- Consanguinité calculée sur 2 ou 3 générations, avec un indicateur de diversité. Une diversité faible fait baisser la fertilité et la santé.
- Pour attirer des étrangers : commerce, alliances, nomades, réputation.
- **Simulation individuelle** tant que la population est petite. **Au-delà d'un seuil, simulation agrégée** (tranches d'âge) : la consanguinité ne joue plus.
- Interface : une liste des habitants et une fiche individuelle. L'arbre généalogique viendra plus tard, en option.

### 4.4 Travail
Par défaut, un villageois va travailler là où il y a de la place. Le joueur peut aussi l'affecter manuellement.

### 4.5 Visibilité
- Quelques dizaines de personnages visibles, avec **un représentant par bâtiment**.
- Leurs déplacements ont une logique : par exemple, un bûcheron va de la forêt à la scierie (recherche de chemin A\*).
- Les bâtiments sont opaques.

## 5. Bâtiments
- Plusieurs tailles sur la grille (1×1, 2×2, 3×2…). C'est déjà géré.
- On peut les construire, les démolir et les réparer.
- **Évolution par âge** (paille → pierre → béton…). Les anciens bâtiments restent jusqu'à ce qu'on les fasse évoluer. Ce qui incite à le faire : résistance, confort (des habitants mal logés travaillent moins bien), nombre d'étages.
- Modèles low-poly construits par le code, ou issus de packs CC0 en citant la source.
- Bâtiments de protection : défenses, réserves, soins…

## 6. Âges
Préhistoire → Antiquité → Moyen Âge → Renaissance → Ère industrielle → Ère moderne → Ère technologique, voire au-delà (voyage spatial).
- On passe à l'âge suivant grâce à un **événement déclencheur** ou à des objectifs (par exemple, découvrir puis exploiter le métal mène à l'âge du fer). Le système de paliers est générique.
- On garde le même village. Chaque âge apporte de nouveaux bâtiments, de nouvelles ressources et de nouvelles mécaniques.

## 7. Événements
**Pas de tower defense** : l'idée est abandonnée. Tous les dangers sont des **événements** qui ralentissent la progression et contre lesquels on peut **se protéger**.

| Type | Exemples | Effets | Protection |
|---|---|---|---|
| Catastrophes | Tempête, inondation, incendie | Bâtiments détruits ou endommagés (en pourcentage) | Bâtiments évolués, plus résistants |
| Météo | Sécheresse, hiver froid | Famine, maladies | Réserves, abris |
| Maladies | Épidémies | Moins de travail, décès | Soins |
| Pillards | Attaques ponctuelles | Bâtiments endommagés (surtout les défensifs), matériaux dérobés | Défenses |

- Au début, les événements sont rares et destructeurs. Dans les âges avancés, ils sont plus fréquents ou plus variés, mais le village résiste mieux.
- **Mise en scène progressive** :
  1. une annonce (ciel, vent, message) ;
  2. des dégâts un par un sur quelques secondes (particules, clignotement, affaissement) ;
  3. des ruines visibles jusqu'à la réparation.
- Les pillards ont une animation simplifiée : des silhouettes arrivent par un bord de la carte. Il n'y a pas de combat.

## 8. Carte
- Zone de construction plate, bordée de montagnes infranchissables et d'une forêt indestructible.
- **Collines** : un terraformeur les aplanit. Une barre de progression avance, puis la zone devient plate, avec un décor tiré au hasard. Il n'y a pas de vrai relief modelable.
- Forêts, carrières et cours d'eau servent de décor. Ils disparaissent si on construit dessus.
- La taille de la grille se règle avec `gridWidth` et `gridDepth`. Pour un terrain rectangulaire, il faudra remplacer `GridHelper`.

## 9. Exploration
Une équipe part en expédition : un leader, des villageois et des provisions. Le joueur choisit la durée, en temps de jeu. Plus l'expédition est longue, plus c'est risqué et plus les récompenses peuvent être grandes : trésors, ressources, personnages… ou rien, ou des pertes. L'équipe peut même ne pas revenir. Il n'y a pas de seconde carte.

## 10. Interface
- **Mode portrait**, commandes 100 % tactiles, **boutons de 44 px minimum**.
- Compteur fps et réglage de qualité (bas, moyen, haut).

## 11. Surprises
Le mécanisme des événements est codé ensemble. Leur **contenu** va dans `data/evenements.js` : c'est Copilot qui l'écrit, et le joueur ne l'ouvre pas.

## 12. Architecture et contraintes
- iPhone 11, PWA hors ligne, moins de 20 Mo, cible de 30 à 60 fps.
- JavaScript en modules ES. Three.js r187 est stocké en local dans `lib/`. Pas de npm ni d'étape de build.
- Le joueur veut comprendre le code.

Choix d'architecture :
1. **Les données sont séparées de l'affichage** : le `mesh` n'est qu'une représentation.
2. **Une horloge à tics** commune à tous les systèmes.
3. **Les définitions des bâtiments** sont organisées par type, par niveau et par âge.
4. **La sauvegarde est versionnée**, avec **export et import** d'un fichier, car iOS peut effacer le `localStorage`.
5. **Le contenu est séparé du moteur**, dans le dossier `data/`.
6. **Plusieurs fichiers JS** plutôt qu'un seul `game.js` géant, et le CSS dans un fichier à part.
7. **Limites** : quelques dizaines de personnages visibles et de leaders, plusieurs milliers d'habitants dans les données, `InstancedMesh` si besoin.

## 13. Feuille de route (validée)
| Version | Contenu | État |
|---|---|---|
| 0.1 | Squelette technique, PWA, hors ligne | ✅ (sauf le compteur fps) |
| 0.2 | Scène 3D, caméra tactile, placement et démolition, bâtiments multi-cases, sauvegarde locale | ✅ |
| 0.3 | Ressources (bois, nourriture, pierre), production, temps qui passe, horloge à tics, pause et vitesse, coûts, affichage des ressources, sauvegarde versionnée, nettoyage du texte v0.1, découpage de `game.js` en modules et CSS séparé, compteur fps | ⏳ |
| 0.4 | Habitants (données) : logement, emploi automatique et manuel, familles, vieillissement, simulation individuelle puis agrégée, export et import de la sauvegarde | |
| 0.5 | Leaders, traits, hérédité, bonus de production | |
| 0.6 | Préhistoire complète : survivre (abri, froid, nourriture), objectifs | |
| 0.7 | Événements négatifs, pertes partielles, protections, réparations, mise en scène | |
| 0.8 | Carte : bords, décor, collines | |
| 0.9 | Villageois visibles et déplacements (A\*) | |
| 0.10 | Antiquité, système de paliers générique, évolution des bâtiments | |
| Plus tard | Âges suivants, expéditions, pillards, consanguinité et étrangers, arbre généalogique, réglage de qualité, équilibrage | |

## 14. Points ouverts
- Seuil de passage à la simulation agrégée, liste des traits, événements déclencheurs des âges, durées des expéditions, équilibrage.
- Mode portrait à imposer dans le manifest (`"orientation": "portrait"`) et à vérifier.
- Taille des boutons actuels à contrôler par rapport au minimum de 44 px.
