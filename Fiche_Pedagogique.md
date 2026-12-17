# DAD-NNN-Chae-ryoung

# Fiche Pédagogique

## Informations étudiant·e
- **Nom :** JANG
- **Prénom :** Chae-ryoung

---

## Profil et connaissances

### Présentation personnelle
Étudiante en 3ème année en Design et Arts Numériques (DAD), je m'intéresse aux croisements entre le design graphique, la typographie et les outils numériques interactifs. À court terme, mon objectif est de développer des systèmes visuels et sonores génératifs autour de la notion de « trace », qui serviront également de base de recherche pour mon projet de diplôme (DNA). À plus long terme, je souhaite approfondir cette pratique hybride mêlant édition, code créatif et installation.

### Compétences
- **CODE CRÉATIF :** J'ai de l'expérience en HTML et CSS. En revanche, j'ai peu d'expérience en programmation générative et en JavaScript : ces langages me sont encore peu familiers et me posent des difficultés.
- **GIT ET VERSIONING :** Découverte de GitHub dans le cadre de ce cours pour structurer et documenter quotidiennement l'avancement de mes recherches.
- **INTERACTIVITÉ ET RENDU TEMPS RÉEL :** Premières expériences d'interactions simples, mais j'ai encore besoin de pratiquer le rendu et la génération en temps réel (visuel et sonore).
- **INSTALLATION ET MISE EN ESPACE :** Expérience dans la mise en espace graphique et éditoriale (organisation d'imprimés et d'éditions dans l'espace d'exposition) ; je souhaite explorer comment matérialiser un dispositif web dans un espace physique d'exposition.
- **PRÉSENTATION ET ARGUMENTATION :** J'essaie de structurer mes recherches et références. Comme je suis moins à l'aise dans les échanges spontanés et les questions improvisées, mon objectif est de gagner en aisance à l'oral.

---

## Projets

### Projet 1

#### Sujet du projet
- **Titre du projet :** Trace Synthesizer
- **Description du projet (environ 150 mots) :** Ce projet interroge la distinction entre l’*usure* (altération lente et durable) et la *trace* (apparition légère, éphémère et destinée à disparaître : buée, empreinte dans la poussière, trace humide, auréole). À partir d'une collecte photographique de ces traces éphémères du quotidien, je conçois un site web d'édition participative. Dans ce laboratoire web, l'utilisateur choisit 2 ou 3 traces parmi 18 et les combine selon un *dosage* et des modes de fusion (*Différence*, *Tissage*, *Mapping*) tout en générant une lecture sonore de l'image. Dans l'archive commune, l'image créée s'efface progressivement avec le temps, mais sa **formule** (combinaison et réglages) reste enregistrée : chacun peut la rejouer et la remixer, poursuivant ainsi un travail collectif.

#### Thématiques de recherche
- **Thématiques que vous souhaitez explorer :** La trace éphémère comme matière graphique et sonore ; la mémoire numérique, l'effacement et l'édition participative sur le web.
- **Pourquoi cette thématique vous intéresse-t-elle ? (environ 100 mots) :** Je m'intéresse à la fragilité des traces quotidiennes qui n'existent que par la photographie avant de s'évaporer ou d'être effacées. Plutôt que de considérer le web comme une galerie figée où tout s'accumule indéfiniment, je souhaite l'aborder comme un milieu vivant soumis au temps : un espace d'édition ouverte où les images créées s'estompent, mais où les gestes et réglages des utilisateurs (la formule) se transmettent et se réactivent collectivement.

#### Outils et techniques
- **Outils que vous comptez utiliser (logiciels, langages de programmation, etc.) :** HTML/CSS, JavaScript (Canvas API, Web Audio API), Python (script de conversion d'images), GitHub, stockage local (`localStorage`) et base de données légère (Supabase) pour l'archivage des formules.
- **Techniques spécifiques que vous souhaitez maîtriser ou expérimenter :** Superposition et déformation simples de plusieurs images selon des pourcentages, lecture sonore de l'image fusionnée comme une partition (balayage de gauche à droite sur 9 secondes : axe vertical = hauteur de note sur une gamme pentatonique, clarté = volume), diminution progressive de l'opacité dans le temps (évaporation), et sauvegarde/rechargement des réglages d'une formule.
- **Différence entre les trois modes de fusion :**
  - **Différence :** met en valeur les écarts de luminosité entre les pixels des deux images pour accentuer les contrastes et les contours.
  - **Tissage :** entrelace les images en bandes ondulées alternées, comme une trame textile.
  - **Mapping :** utilise la luminosité d'une première image comme coordonnées pour déplacer et déformer les formes des autres.

#### Références artistiques
- **Argumentaire expliquant la pertinence de votre projet (environ 150 mots) :** Dans la vie réelle, une trace éphémère disparaît avec le temps et ne peut être reproduite à l'identique. Le médium web permet ici d'inventer une mécanique propre : si le résultat visuel s'évapore progressivement dans l'archive commune, le code conserve la mémoire de sa fabrication (la formule). En réactivant la formule d'un autre visiteur, l'utilisateur génère une nouvelle itération qui n'est plus l'original, mais une réinterprétation collective. Ce système répond directement à l'enjeu de l'édition participative : chacun devient co-éditeur d'une matière visuelle et sonore en perpétuelle transformation, reliant l'observation sensible du quotidien à la logique algorithmique du réseau.

- **Références artistiques qui inspirent votre travail (livres, artistes, œuvres, etc.) :** 
  - *Règles et observation :* Sol LeWitt (*Wall Drawings*, à partir de 1968), pour l'idée comme « machine qui fait l'art » et des instructions exécutées par d'autres, en lien avec ma formule rejouable ou modifiable ; Karl Blossfeldt (*Urformen der Kunst*, 1928/1929), pour l'observation rapprochée de petites surfaces (jusqu'à un grossissement de 30×) comme outil d'étude, tout en notant que dans mon projet la cohérence vient surtout des règles de l'outil plutôt que d'une prise de vue uniforme.
  - *Traces et disparition :* Man Ray et Marcel Duchamp, *Élevage de poussière* (1920), pour la captation photographique d'une matière fragile et destinée à être effacée ; Francis Alÿs, *Paradox of Praxis 1* (1997), sur l'enregistrement d'une action qui s'efface avec le temps.
  

  #### Démarche photographique et choix graphiques
- **Photographies originales (travail manuel) :** Les 18 textures ne sont pas générées par IA, mais photographiées directement au quotidien (buée, poussière, gouttes d'eau, auréoles, résidus). Chaque prise de vue a ensuite été triée, recadrée en carré (`800×800 px`) et déclinée manuellement en couleur et en noir et blanc afin de créer une base cohérente.
- **Choix graphiques et identité de laboratoire :** La mise en page s'inspire d'une grille sobre et d'un univers de laboratoire (badge de chercheur, tickets de formule), sans effets décoratifs superflus, afin de laisser toute la place à la matière des traces. La palette est volontairement réduite à quatre couleurs (`#0E36D6`, `#999B9C`, `#1A191E`, `#F7FBFB`) : le bleu sert uniquement à signaler les éléments actifs et la lecture sonore, tandis que la typographie **BBH Bartle** a été choisie pour donner au titre `TRACES` une présence plus large et affirmée en contraste avec les images en grille.

- **Références (concept, fonctionnement et mise en page) :**

  **1. Sol LeWitt, *Wall Drawings* (art à protocole)** — [MASS MoCA](https://massmoca.org/sol-lewitt/)
- *Je regarde :* une œuvre définie par des instructions écrites plutôt que par un objet unique : même si le dessin disparaît, le protocole permet de le refaire.
- *Dans le site :* la **formule** de chaque fusion (traces, dosage, mode, paramètres, graine). Dans l'archive, l'image s'évapore avec le temps, mais sa formule reste et peut être rejouée à tout moment (*« Les images s’évaporent, la formule reste »*).

  **2. Are.na (archive collaborative et filiation)** — [site officiel](https://www.are.na/)
- *Je regarde :* une plateforme de collecte simple, sans décoration, où chaque élément est relié à un auteur, une date et des reprises par d'autres utilisateurs.
- *Dans le site :* le **mur commun** (`Archive`), où chaque fusion affiche son numéro, son auteur (`par ...`), son âge et son compteur de remix, avec une chaîne de **filiation** (`#1 → #4`) quand on reprend ou complète une fusion existante.

  **3. Carte professionnelle / badge de laboratoire (identité d'agent)**
- *Je regarde :* les cartes d'accès administratives ou de laboratoire (bandeau tricolore, photo/initiale, grade, statut, tampons de validation).
- *Dans le site :* la **carte de chercheur** à l'entrée du site, avec progression par grades (`Stagiaire` → `Directeur`) et système de tampons obtenus selon les actions réalisées.

| <img src="img/reference/badge_de_chercheur.png" width="260" alt="Référence badge de laboratoire"> |
| :---: |
| *Référence visuelle : badge d'identification de laboratoire* |

  **4. Mise en page en grille simple**
- *Je regarde :* une organisation en grille régulière et sobre, sans effets décoratifs, pour rendre la navigation directe.
- *Dans le site :* le menu en haut, la grille en 2 rangées dans `Collection` (10 photos en haut, 8 en bas avec marges de 4 px) et la grille de vignettes dans `Archive`.

---

## Actions

### Présentation orale d'un sujet artistique ou design (documentation de recherche)
// Présentation du projet *Trace Synthesizer* (3 min au bilan intermédiaire du 02/12/2026 ; présentation finale de 5 min prévue le 11/12/2026).

### Accrochage de rendu
Installation d'un ordinateur permettant aux visiteurs de manipuler le site en temps réel (sélection des 18 traces, réglage du dosage, fusion visuelle et écoute du son via des enceintes ou un casque). Autour de l'écran, des maquettes de *tickets de formule* ainsi qu'une synthèse des références et du processus de travail prolongent le dispositif numérique dans l'espace d'exposition — l'impression sur *papier calque* n'ayant finalement pas pu être réalisée, et l'intégration d'une mini-imprimante thermique étant prévue pour le bilan final.
| <img src="img/installation/installation4.jpg" width="520" alt="Plan de mise en espace (croquis d'installation)"> |
| :---: |
| *Plan de mise en espace : croquis d'intention (poste interactif, son, échantillons de textures, documentation et mini-imprimante thermique prévue pour le bilan)* |

### Contribution au logiciel
Conception d'un outil web d'édition participative permettant à chaque utilisateur de combiner des textures photographiques, d'expérimenter des algorithmes de fusion en temps réel et de partager ses paramètres de création (formules JSON) pour que d'autres puissent les prolonger. À partir d'une base développée avec l'aide de l'IA, j'ai assuré la mise à jour des données de traces (`data.js`), l'ajustement des variables visuelles, de la grille et des textes (`style.css`, `index.html`), ainsi que le réglage de paramètres clés (`fusion.js`, `son.js`) vérifiés à l'écran et à l'écoute.

---

## Planification

### Planning de travail
- **Étape 1 (23/11 - 27/11) :** Collecte photographique de traces éphémères (buée, poussière, traces humides, etc.), normalisation des images, réalisation des croquis d'interface (3 écrans) et premiers tests de prototype.
- **Étape 2 (30/11 - 04/12) :** Bilan de mi-parcours (01/12), développement des modes de fusion (différence, tissage, mapping), intégration de la synthèse sonore et du système de sauvegarde/rechargement des formules.
- **Étape 3 (07/12 - 11/12) :** Implémentation de l'effacement progressif dans l'archive, passage au son en partition, test écrit de code (09/12), préparation des supports d'installation (*tickets de formule*, synthèses) et accrochage final (11/12).

---

## Commentaires et questions
- **Forme finale :** Privilégier pour le 11/12 un poste interactif (ordinateur + son) entouré de supports légers (maquettes de *tickets de formule*, synthèses de références et d'étapes), avant l'ajout d'une impression thermique en direct pour le bilan.
- **Modération :** Le corpus de 18 traces est fermé ; pour les champs libres (nom du chercheur et titre de fusion), la longueur des caractères est limitée (`maxlength`) et l'effacement progressif régule naturellement l'affichage dans le mur commun.
- **Partage en ligne :** Le partage en ligne du mur commun est actif via **Supabase**, tout en conservant une sauvegarde locale (`localStorage`).

---

## Journal de bord
*Ajoutez une entrée à chaque jour de cours, la plus récente en haut.*

### 11/12/2026 — Présentation finale, installation et retours
- **Ce que j'ai fait :** Installation du poste interactif avec le son, des maquettes de *tickets de formule* et des synthèses de recherche, puis présentation orale de 5 minutes suivie d'un échange avec l'enseignant et les étudiant·e·s. Le partage en ligne du mur commun via **Supabase** (complété par `localStorage`) est désormais actif.
- **Retours reçus :**
  - *Points positifs :* la clarté de la présentation, l'atmosphère de laboratoire créée par l'installation minimale et la logique participative permettant de rejouer et superposer les fusions ont été appréciées.
  - *Pistes d'amélioration :* mieux mettre en avant mon travail direct (**photographie et choix graphiques**) plutôt que le seul fonctionnement technique ; expliciter ce qui rend certains résultats visuels intéressants ; préciser la différence entre les modes **Tissage** (entrelacement en bandes) et **Mapping** (déformation par la lumière) ; et enrichir le corpus au-delà de 18 images sources.
- **Prochaine étape (bilan) :** Documenter davantage le processus photographique et les choix typographiques/colorimétriques, sélectionner et commenter 1 à 2 résultats de fusion marquants, élargir la collection de traces et intégrer l'impression thermique en direct des *tickets de formule*.

- **Captures / liens :**

| <img src="img/installation/installation1.jpg" width="800" alt="Vue d'ensemble de l'installation Trace Synthesizer"> |
| :---: |
| *Vue d'ensemble de l'installation : poste interactif sur table lumineuse/vitrée et documentation* |

| <img src="img/installation/installation2.jpg" width="400" alt="Écran d'accueil TRACES avec carte de chercheur et casque"> | <img src="img/installation/installation3.jpg" width="400" alt="Maquettes de tickets de formule et planches de textures sur la table"> |
| :---: | :---: |
| *Interface d'accueil (carte de chercheur) et casque pour la lecture sonore* | *Détail de la table : maquettes de tickets de formule et échantillons de textures* |


### 09/12/2026
- **Ce que j'ai fait :**
  - *Interface et son :* j'ai retiré *2 tons*, *Seuil* et *Pixels* de l'interface du laboratoire pour éviter les doublons avec les filtres N&B/Original et garder des commandes cohérentes avec la notion de trace éphémère. J'ai également remplacé le système sonore par une lecture de l'image fusionnée comme une **partition** : une ligne bleue balaie l'image de gauche à droite en 9 secondes, la hauteur correspond à la note (gamme pentatonique) et la clarté règle le volume.
  - *Intervention personnelle dans le code :* dans `son.js` et `fusion.js`, j'ai identifié et ajusté moi-même plusieurs paramètres clés (seuil de clarté `0.75`, volume maximal `0.16`, durée de balayage `SON_DUREE = 9`, étirement de la lumière `haut = Math.max(haut, 40)` et multiplicateur `1.5` en mode *Différence*) en testant le rendu visuel et sonore.
  - *Édition PNG, test de code et supports d'installation :* j'ai édité des images en PNG (avec transparence sur les zones de texture pour l'impression), passé le test écrit de code et préparé les maquettes de *tickets de formule* ainsi que les synthèses de références et d'étapes pour l'installation.
- **Problèmes rencontrés :** Avec l'ancien système sonore, les textures sonnaient trop pareil et le lien avec l'image était difficile à justifier ; le passage à une lecture en partition rend la logique plus lisible à l'écran, tout en restant une règle de traduction choisie. Par ailleurs, je n'ai finalement pas pu faire l'impression sur *papier calque* pour l'installation.
- **Prochaine étape :** Mettre à jour le dépôt GitHub, préparer les derniers éléments et installer le dispositif pour la présentation de demain (11/12).
- **Captures / liens :**

| <img src="img/screenshot/screenshot_0912_son.png" width="450" alt="Lecture du résultat en partition avec ligne bleue"> | <img src="img/screenshot/screenshot_0912_reglages.png" width="450" alt="Réglages simplifiés sans 2 tons, Seuil et Pixels"> |
| :---: | :---: |
| *Lecture en partition (ligne bleue sur le résultat)* | *Réglages allégés (sans 2 tons, Seuil et Pixels)* |

| <img src="img/screenshot/screenshot_0912_png.png" width="600" alt="Préparation des textures en PNG avec transparence"> |
| :---: |
| *Édition d'une texture en PNG avec transparence sur Photoshop* |

| <img src="img/trace_papier1.png" width="350" alt="Planche de textures préparée pour papier calque (1)"> | <img src="img/trace_papier2.png" width="350" alt="Planche de textures préparée pour papier calque (2)"> |
| :---: | :---: |
| *Planche de textures pour papier calque (1)* | *Planche de textures pour papier calque (2)* |

### 08/12/2026
- **Ce que j'ai fait :**
  - *Références :* j'ai clarifié et organisé les références qui correspondent à mon projet (Sol LeWitt autour du protocole et de la *formule*, Are.na pour l'archive collaborative et la filiation, la carte de chercheur et la mise en page en grille).
  - *Mise en page et police :* j'ai fait de légères retouches d'interface et de typographie (allègement de certains éléments visuels dans la barre de sélection, la carte chercheur et la barre de dosage en phase de réglage).
  - *Installation :* j'ai réfléchi à la mise en espace du projet (privilégier des supports légers de type fiche protocole / tickets de formule plutôt qu'une édition lourde pour vendredi, et garder l'impression thermique de *ticket de formule* pour le bilan).
- **Problèmes rencontrés :**
- **Prochaine étape :** Mettre à jour les fichiers en local et régénérer les ressources si besoin ; préparer les images/impressions pour l'installation ; exporter et compiler la documentation (processus de travail, captures et références).
- **Captures / liens :**

| <img src="img/screenshot/screenshot_0812_1.png" width="420" alt="Retouches d'interface du 08/12/2026 (1)"> | <img src="img/screenshot/screenshot_0812_2.png" width="420" alt="Retouches d'interface du 08/12/2026 (2)"> |
| :---: | :---: |
| *Ajustements d'interface et de mise en page (1)* | *Ajustements d'interface et de mise en page (2)* |

| <img src="img/screenshot/screenshot_0812_3.png" width="420" alt="Retouches d'interface du 08/12/2026 (3)"> | <img src="img/screenshot/screenshot_0812_4.png" width="420" alt="Retouches d'interface du 08/12/2026 (4)"> |
| :---: | :---: |
| *Ajustements d'interface et de mise en page (3)* | *Ajustements d'interface et de mise en page (4)* |

### 07/12/2026
- **Ce que j'ai fait :**
  - *Photos :* j'ai photographié et retouché 11 nouvelles textures (#08 à #18), chacune en version couleur et en noir et blanc (800×800 px). La collection compte maintenant **18 textures** au lieu de 7.
  - *Numérotation :* les numéros affichés sur le site (#01 à #18) suivent maintenant l'ordre des fichiers (`texture1_1.jpg`, `texture1_2.jpg`, etc.).
  - *Mise en page :* la collection remplit tout l'écran (marges et espaces réduits à 4 px). Je n'ai pas atteint 20 textures, donc j'ai supprimé les cases vides : 10 photos en haut, 8 en bas. Dans l'archive, les images sont plus grandes et remplissent la largeur.
  - *Titre :* j'ai changé la police du titre TRACES pour **BBH Bartle** (Google Fonts, licence libre), plus large et plus affirmée.
- **Problèmes rencontrés :**
- **Prochaine étape :** Compléter les fiches des textures (lieu, geste, durée, date) ; mettre à jour le site en ligne (GitHub Pages) avec cette version ; préparer la révision du code avant le test écrit ; structurer les supports de présentation.
- **Captures / liens :**

| <img src="img/screenshot/screenshot_3.png" width="620" alt="Interface Collection 10 + 8 et titre BBH Bartle"> |
| :---: |
| *Interface mise à jour : grille 10 + 8 (18 textures) et titre BBH Bartle* |

| <img src="img/texture/texture16_1.jpg" width="170" alt="Texture 16 couleur"> | <img src="img/texture/texture16_2.jpg" width="170" alt="Texture 16 noir et blanc"> | <img src="img/texture/texture17_1.jpg" width="170" alt="Texture 17 couleur"> | <img src="img/texture/texture17_2.jpg" width="170" alt="Texture 17 noir et blanc"> |
| :---: | :---: | :---: | :---: |
| *#16 couleur* | *#16 noir et blanc* | *#17 couleur* | *#17 noir et blanc* |

### 04/12/2026
- **Ce que j'ai fait :**
  - *Prototype et logique d'archive :* après le bilan du 02/12, j'ai poursuivi l'ajustement du laboratoire et du mur commun (conservation de la *formule* permettant de rejouer une fusion et mise en place de l'effacement progressif de l'image dans le temps).
  - *Données et ajustements CSS/HTML :* j'ai complété les fiches descriptives des traces dans `data.js` (lieu, geste, durée) et ajusté directement plusieurs variables visuelles, dimensions de grille et textes d'interface dans `style.css` et `index.html`.
  - *Préparation des textures :* j'ai avancé sur le tri, la normalisation (800×800 px) et les déclinaisons couleur / noir et blanc de nouvelles traces éphémères (#10, #12, #13, #15) pour élargir la collection.
- **Captures / liens :**

| <img src="img/texture/texture10_1.jpg" width="150" alt="Texture #10 couleur"> | <img src="img/texture/texture10_2.jpg" width="150" alt="Texture #10 noir et blanc"> | <img src="img/texture/texture12_1.jpg" width="150" alt="Texture #12 couleur"> | <img src="img/texture/texture12_2.jpg" width="150" alt="Texture #12 noir et blanc"> |
| :---: | :---: | :---: | :---: |
| *#10 couleur* | *#10 N&B* | *#12 couleur* | *#12 N&B* |

| <img src="img/texture/texture13_1.jpg" width="150" alt="Texture #13 couleur"> | <img src="img/texture/texture13_2.jpg" width="150" alt="Texture #13 noir et blanc"> | <img src="img/texture/texture15_1.jpg" width="150" alt="Texture #15 couleur"> | <img src="img/texture/texture15_2.jpg" width="150" alt="Texture #15 noir et blanc"> |
| :---: | :---: | :---: | :---: |
| *#13 couleur* | *#13 N&B* | *#15 couleur* | *#15 N&B* |

### 02/12/2026
- **Ce que j'ai fait :** Complément et organisation des contenus à publier sur GitHub. Présentation orale de 3 minutes sur *Trace Synthesizer* et prise en compte des retours du professeur sur l'avancement, la documentation, les références et la mise en espace.
- **Problèmes rencontrés :** Le format de 3 minutes est adapté à l'entraînement, et les explications ainsi que les références ont aidé à mieux comprendre le projet. En revanche, il manquait un lien direct vers le site interactif, une distinction claire dans le markdown entre les photos d'origine, les résultats de fusion et les étapes du processus (ainsi que la présence de ces fichiers dans le dossier du projet), et davantage de maquettes graphiques et de références visuelles pour montrer l'orientation des écrans. Il faut aussi aller à l'essentiel à l'oral malgré la richesse des idées.
- **Prochaine étape :** Ajouter le lien du site en ligne dans la documentation, organiser et distinguer clairement les images sources, les résultats de fusion et les étapes du processus (dans le dossier et la fiche), enrichir les maquettes graphiques et les références visuelles, et structurer le contenu de la présentation orale.
- **Captures / liens :**

### 01/12/2026
- **Ce que j'ai fait :** Bilan de mi-parcours avec l'enseignant, puis journée consacrée aux références.
  - *Retours :* l'outil fonctionne et les résultats visuels sont intéressants ; la question n'est plus technique mais celle du sens (où est la valeur du projet quand le code est facile à produire avec l'IA, quelle forme finale, qui peut publier, quel vocabulaire, quelles références).
  - *Vocabulaire :* « recette » devient **formule** (« recette » évoque la cuisine ; la formule contient des proportions et des réglages, comme dans un laboratoire).
  - *Références retenues :* **Sol LeWitt** (*Wall Drawings*, à partir de 1968 : l'idée est « une machine qui fait l'art », des instructions exécutées par d'autres, comme ma formule qu'un autre visiteur rejoue ou modifie), **Karl Blossfeldt** (*Urformen der Kunst*, 1928/1929 : gros plans de petites formes jusqu'à 30×, outil d'étude pour des étudiants, comme mon laboratoire qui permet d'explorer des textures en les combinant) et **Man Ray & Marcel Duchamp** (*Élevage de poussière*, 1920 : captation d'une matière fragile destinée à disparaître).
  - *Site :* retrait de la mécanique du souffle, suppression de la limite de trois fusions, mot « formule » dans l'interface.
- **Problèmes rencontrés :** Écarter certaines pistes a aidé à préciser mon propos : mes prises de vue et retouches varient d'une photo à l'autre (la cohérence vient donc surtout des règles de l'outil, 800×800 px et modes de fusion), et Warburg est centré sur l'agencement des images alors que mon projet porte sur la fusion, l'évaporation et la conservation de la formule. Une image numérique ne s'effaçant pas d'elle-même, j'ai choisi d'en programmer la disparition progressive. Enfin, le code de partage est écrit et testé en local, mais tant que la base en ligne n'est pas créée, le mur commun reste stocké dans le navigateur.
- **Prochaine étape :** Compléter les fiches des textures (lieu, geste, durée, retouche) ; limiter la longueur des noms et titres et prévoir la suppression d'une fusion (modération) ; mettre l'archive en ligne avec Supabase ; rédiger une déclaration d'intention ; écrire moi-même une petite fonction avant le test écrit.
- **Captures / liens :**

| <img src="img/reference/SolLewitt.jpg" width="300" alt="Sol LeWitt"> | <img src="img/reference/KarlBlossfeldt.jpg" width="300" alt="Karl Blossfeldt"> | <img src="img/reference/ManRay_MarcelDuchamp.jpg" width="300" alt="Élevage de poussière"> |
| :---: | :---: | :---: |
| *Sol LeWitt* | *Karl Blossfeldt* | *Man Ray & Marcel Duchamp* |

| <img src="img/screenshot/screenshot_collection.jpg" width="220" alt="Capture collection"> | <img src="img/screenshot/screenshot_laboratoire.jpg" width="220" alt="Capture laboratoire"> | <img src="img/screenshot/screenshot_labo.jpg" width="220" alt="Capture vue fusion"> | <img src="img/screenshot/screenshot_mur.jpg" width="220" alt="Capture sélection"> |
| :---: | :---: | :---: | :---: |
| *État du site : mur commun / collection* | *État du site : laboratoire* | *État du site : résultat de fusion* | *État du site : sélection* |

### 30/11/2026
- **Ce que j'ai fait :** Passage du prototype statique à une version plus jouable. Intégration de 6 nouvelles séries de textures (N&B + couleur, 800×800 px) en remplacement des premières, et refonte de l'interface : palette réduite à quatre couleurs (bleu #0E36D6, gris #999B9C, noir #1A191E, blanc #F7FBFB), une seule famille typographique, collection en longues bandes N&B qui s'ouvrent en carré couleur au survol, avec une grille prévue pour 20 textures. Ajout d'une carte de chercheur à l'entrée du site (nom / pseudonyme) et d'un système de « gouttes » : chaque chercheur dispose de 3 fusions, chaque fusion en coûte une, et l'on regagne une goutte en soufflant (appui long) sur la fusion d'un autre chercheur dans le mur commun, ce qui retarde aussi l'évaporation de l'image. Ajout d'un grade (Stagiaire → Directeur) et de tampons à obtenir sur la carte. Correction de bugs (grille redessinée à chaque clic, cadre coupé dans l'archive). Relecture du code produit avec l'aide d'outils d'IA (Gemini, Claude) pour comprendre sa structure.
- **Problèmes rencontrés :** Le site restait trop statique, j'ai donc cherché à y introduire certaines conventions du jeu vidéo (vies, grades, tampons) appliquées à l'univers du laboratoire, en m'inspirant de l'approche très codifiée et minimale de Pippin Barr. Autre difficulté : mes photos sont de faible résolution, d'où le choix d'un affichage en bandes puis en carré limité en taille. Enfin, l'archive et les gouttes sont pour l'instant stockées dans le navigateur (localStorage) : le « mur commun » n'est pas encore réellement partagé entre visiteurs.
- **Prochaine étape :** Compléter les informations des textures dans `data.js` (lieu, geste, durée), photographier les 20 textures, et tester un stockage partagé (Firebase/Supabase) pour que l'archive soit commune.
- **Captures / liens :**

| <img src="img/screenshot/v5_collection.jpg" width="450" alt="Collection en bandes"> | <img src="img/screenshot/v8_carte.png" width="450" alt="Carte de chercheur"> |
| :---: | :---: |
| *Collection : bandes N&B, carré couleur au survol* | *Carte de chercheur : 3 gouttes, grade et tampons* |

### 27/11/2026
- **Ce que j'ai fait :** Approfondissement de l'architecture du site à partir de mes premiers croquis papier et réalisation de maquettes numériques détaillées pour chaque étape (notamment l'écran de sélection des textures avec panneau d'informations et l'interface du laboratoire de fusion). Retouche et normalisation de mes photographies de traces éphémères (recadrage en carré 800×800 px, nettoyage, déclinaisons noir et blanc et couleur). Structuration du contexte de mon projet pour générer une première base de code (HTML/CSS/JS) et intégration de mes propres textures afin de tester le rendu visuel de la page principale (Collection).
- **Problèmes rencontrés :** Nécessité de bien structurer mes intentions avant d'utiliser l'IA pour le code, et besoin de maîtriser les bases techniques (variables, tableaux de données, CSS) pour pouvoir ajuster moi-même la mise en page et les réglages.
- **Prochaine étape :** Comprendre et modifier les paramètres de base du code (données des traces dans `data.js`, grille et couleurs dans `style.css`) et préparer le bilan de mi-parcours (01/12).
- **Captures / liens :**

| <img src="img/screenshot/screenshot_1.jpg" width="300" alt="Maquette numérique - Sélection"> | <img src="img/screenshot/screenshot_2.jpg" width="300" alt="Maquette numérique - Laboratoire"> |
| :---: | :---: |
| *Maquette numérique : écran de sélection et panneau d'informations* | *Maquette numérique : interface du laboratoire de fusion* |

| <img src="img/texture/texture1_1.jpg" width="180" alt="Texture #01 couleur"> | <img src="img/texture/texture1_2.jpg" width="180" alt="Texture #01 N&B"> | <img src="img/texture/texture4_1.jpg" width="180" alt="Texture #04 couleur"> | <img src="img/texture/texture4_2.jpg" width="180" alt="Texture #04 N&B"> |
| :---: | :---: | :---: | :---: |
| *#01 couleur* | *#01 N&B* | *#04 couleur* | *#04 N&B* |

### 25/11/2026
- **Ce que j'ai fait :** Réalisation des premiers croquis (maquettes) de l'interface en 3 étapes (*Sélection des textures*, *Fusion des textures*, *Archives communes*). Analyse des points à améliorer dans le parcours utilisateur (notamment le mode « aveugle » avant la fusion et le dosage des textures) et développement de maquettes numériques détaillées. Début de la collecte photographique de traces éphémères réelles (poussière, gouttes d'eau, auréoles, résidus).
- **Problèmes rencontrés :** Nécessité de trouver le bon équilibre entre automatisation et contrôle manuel dans le laboratoire de fusion, et d'harmoniser le cadrage des premières photos collectées.
- **Prochaine étape :** Recadrer et normaliser les premières photographies de textures (800×800 px), créer le fichier `traces.json` et coder le premier prototype fonctionnel de fusion sur p5.js.
- **Captures / liens :**

<p>
  <img src="img/carnet/note5.png" width="220" alt="Croquis d'interface">
  <img src="img/photo_originale/texture5.jpg" width="220" alt="Texture 5 Photo originale">
  <img src="img/texture/texture5_1.jpg" width="220" alt="Texture 5 couleur">
  <img src="img/texture/texture5_2.jpg" width="220" alt="Texture 5 Noir & Blanc">
</p>

### 24/11/2026
- **Ce que j'ai fait :** Échange avec l'enseignant permettant de clarifier la distinction conceptuelle entre *usure* (durable) et *trace* (éphémère). Redéfinition du corpus photographique vers des traces passagères, réalisation des premiers croquis / notes visuelles et conception du système d'archive éphémère avec conservation des « recettes » de création.
- **Problèmes rencontrés :** Nécessité de rendre le dispositif immédiatement lisible visuellement (maquettes d'interface) et d'ancrer la disparition des images dans une logique cohérente avec le médium web.
- **Prochaine étape :** Réaliser les maquettes détaillées des 3 écrans du site, photographier une première série de traces éphémères et coder le prototype de fusion d'images sur p5.js.
- **Captures / liens :**

<p>
  <img src="img/carnet/note1.png" width="200" alt="Note de recherche 1">
  <img src="img/carnet/note2.png" width="200" alt="Note de recherche 2">
  <img src="img/carnet/note3.png" width="200" alt="Note de recherche 3">
  <img src="img/carnet/note4.png" width="200" alt="Note de recherche 4">
</p>

### 23/11/2026
- **Ce que j'ai fait :** Première présentation de l'idée autour de la collecte de textures de traces et de la génération procédurale visuelle et sonore. Réception des premiers retours sur l'édition participative et la pertinence du web.
- **Problèmes rencontrés :** Sujet initial trop large (« trace » en général) et besoin de justifier pourquoi le web est le médium le plus adapté.
- **Prochaine étape :** Affiner le périmètre de collecte et structurer la logique participative du site.
- **Captures / liens :**