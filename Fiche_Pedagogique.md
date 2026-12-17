# DAD-NNN-Chae-ryoung

# Fiche Pédagogique

> Pour le suivi chronologique et les photos, voir [`Journal_de_bord.md`](Journal_de_bord.md).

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
| *Plan de mise en espace : croquis d'intention (écran, haut-parleurs, échantillons de textures, documentation et mini-imprimante prévue pour le bilan)* |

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

