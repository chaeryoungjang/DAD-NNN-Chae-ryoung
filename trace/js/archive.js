// ============================================================
//  archive.js : le mur commun
//  Le mur et les carnets sont gardés dans le navigateur (localStorage, copie locale)
//  ET, si js/partage.js est rempli, dans la base en ligne : tout le monde voit le même mur.
// ============================================================

const CLE_ARCHIVE = 'traces.archive.v4';
const CLE_VIE = 'traces.vie.v1';

// Liste des durées de vie proposées (en minutes). 0 = jamais (option A)
const CHOIX_VIE = [
  { minutes: 2,    texte: '2 min (démo)' },
  { minutes: 60,   texte: '1 heure' },
  { minutes: 360,  texte: '6 heures' },
  { minutes: 1440, texte: '24 heures' },
  { minutes: 0,    texte: 'Jamais (A)' }
];

// Chaque chercheur (chaque nom) a sa propre progression, rangée dans le navigateur sous son nom.
function lireProfils(cle) {
  try { return JSON.parse(localStorage.getItem(cle)) || {}; } catch (e) { return {}; }
}
function ecrireProfils(cle, tous) {
  try { localStorage.setItem(cle, JSON.stringify(tous)); } catch (e) { /* rien */ }
}

// ---------- Le carnet du chercheur : grade et tampons ----------
const CLE_CARNET = 'traces.carnet.v1';

// Points = fusions faites + fusions archivées + fusions des autres consultées
const GRADES = [
  { points: 0,  nom: 'Stagiaire' },
  { points: 3,  nom: 'Chercheur' },
  { points: 6,  nom: 'Chef de labo' },
  { points: 10, nom: 'Directeur' }
];

const TAMPONS = [
  { id: 'fusion',  nom: 'Première fusion' },
  { id: 'archive', nom: 'Archivé' },
  { id: 'observateur', nom: 'Observateur' },
  { id: 'remix',   nom: 'Remix' },
  { id: 'trio',    nom: 'Trio' }
];

const carnet = {
  nom: 'Anonyme',
  fusions: 0,
  archives: 0,
  visites: 0,             // nombre de fusions différentes ouvertes dans le mur
  vues: [],               // numéros des fusions déjà consultées
  tampons: [],            // identifiants des tampons obtenus
  attente: [],            // tampons à montrer à l'écran : { titre, sous }

  charger(nom) {
    this.nom = nom || 'Anonyme';
    const d = this.lire(this.nom);
    this.fusions = d.fusions;
    this.archives = d.archives;
    this.visites = d.visites;
    this.vues = d.vues.slice();
    this.tampons = d.tampons.slice();
  },

  // Lit le carnet d'un nom sans changer de chercheur
  lire(nom) {
    const d = lireProfils(CLE_CARNET)[nom] || {};
    return { fusions: d.fusions || 0, archives: d.archives || 0, visites: d.visites || 0, vues: d.vues || [], tampons: d.tampons || [] };
  },

  donnees() {
    return { fusions: this.fusions, archives: this.archives, visites: this.visites, vues: this.vues, tampons: this.tampons };
  },

  sauver() {
    const tous = lireProfils(CLE_CARNET);
    tous[this.nom] = this.donnees();
    ecrireProfils(CLE_CARNET, tous);
    if (partage.actif()) {                      // copie dans la base en ligne (une ligne par nom)
      partage.requete('POST', 'carnets?on_conflict=nom', { nom: this.nom, data: this.donnees() },
        { 'Prefer': 'resolution=merge-duplicates,return=minimal' })
        .catch((e) => console.warn('Carnet non envoyé', e));
    }
  },

  // Récupère le carnet en ligne et le fusionne avec la copie locale (on garde le plus avancé).
  async synchroniser() {
    if (!partage.actif()) return;
    const nom = this.nom;
    try {
      const lignes = await partage.requete('GET', 'carnets?select=data&nom=eq.' + encodeURIComponent(nom));
      if (nom !== this.nom) return;             // le chercheur a changé entre-temps
      const d = (lignes && lignes[0] && lignes[0].data) || {};
      this.fusions = Math.max(this.fusions, d.fusions || 0);
      this.archives = Math.max(this.archives, d.archives || 0);
      for (const v of (d.vues || [])) if (!this.vues.includes(v)) this.vues.push(v);
      this.visites = this.vues.length > this.visites ? this.vues.length : Math.max(this.visites, d.visites || 0);
      for (const t of (d.tampons || [])) if (!this.tampons.includes(t)) this.tampons.push(t);
      this.sauver();
    } catch (e) { console.warn('Carnet non synchronisé', e); }
  },

  points(d) {
    d = d || this;
    return d.fusions + d.archives + d.visites;
  },

  // Grade d'un carnet : renvoie { nom, suivant (ou null), points }
  grade(d) {
    const p = this.points(d);
    let indice = 0;
    for (let i = 0; i < GRADES.length; i++) {
      if (p >= GRADES[i].points) indice = i;
    }
    return { nom: GRADES[indice].nom, indice: indice, suivant: GRADES[indice + 1] || null, points: p };
  },

  gagnerTampon(id) {
    if (this.tampons.includes(id)) return;
    this.tampons.push(id);
    const t = TAMPONS.find((x) => x.id === id);
    this.attente.push({ titre: t.nom, sous: 'tampon' });
  },

  // Note un événement : 'fusion' (avec trio / remix), 'archive' ou 'visite' (avec le numéro de la fusion ouverte)
  noter(evenement, details) {
    const avant = this.grade().indice;
    if (evenement === 'fusion') {
      this.fusions++;
      this.gagnerTampon('fusion');
      if (details && details.trio) this.gagnerTampon('trio');
      if (details && details.remix) this.gagnerTampon('remix');
    }
    if (evenement === 'archive') { this.archives++; this.gagnerTampon('archive'); }
    if (evenement === 'visite' && !this.vues.includes(details)) {
      this.vues.push(details);
      this.visites++;
      this.gagnerTampon('observateur');
    }
    const apres = this.grade();
    if (apres.indice > avant) this.attente.push({ titre: apres.nom, sous: 'promotion' });
    this.sauver();
  }
};

const archive = {
  liste: [],          // toutes les fusions : { id, recette, titre, parent, creeLe, remix, vignette, demo }
  prochainId: 1,
  vieMinutes: CONFIG.VIE_PAR_DEFAUT_MIN,

  charger() {
    try {
      const brut = localStorage.getItem(CLE_ARCHIVE);
      if (brut) {
        const donnees = JSON.parse(brut);
        this.liste = donnees.liste;
        this.prochainId = donnees.prochainId;
      }
      const vie = localStorage.getItem(CLE_VIE);
      if (vie !== null) this.vieMinutes = parseInt(vie, 10);
    } catch (e) {
      console.warn('Archive illisible, on repart de zéro', e);
      this.liste = [];
    }
  },

  // Le nombre de reprises d'une fusion = le nombre de fusions qui l'ont pour parent
  recalculerReprises() {
    for (const e of this.liste) e.remix = 0;
    for (const e of this.liste) {
      const pere = e.parent ? this.trouver(e.parent) : null;
      if (pere) pere.remix++;
    }
  },

  // Télécharge toutes les fusions de la base en ligne (si elle est configurée)
  async synchroniser() {
    if (!partage.actif()) return;
    try {
      const lignes = await partage.requete('GET', 'fusions?select=*&order=id.asc');
      this.liste = lignes.map((l) => ({
        id: l.id, recette: l.recette, titre: l.titre || '', auteur: l.auteur || 'Anonyme',
        parent: l.parent, creeLe: Number(l.cree_le), remix: 0, vignette: l.vignette, demo: !!l.demo
      }));
      this.prochainId = this.liste.reduce((m, e) => Math.max(m, e.id), 0) + 1;
      this.recalculerReprises();
      partage.etat = 'en ligne';
      this.sauver();
    } catch (e) {
      partage.etat = 'hors ligne';
      console.warn('Mur partagé injoignable, copie locale utilisée', e);
    }
  },

  sauver() {
    try {
      localStorage.setItem(CLE_ARCHIVE, JSON.stringify({ liste: this.liste, prochainId: this.prochainId }));
    } catch (e) {
      console.warn('Impossible de sauvegarder (stockage plein ?)', e);
    }
  },

  changerVie(minutes) {
    this.vieMinutes = minutes;
    try { localStorage.setItem(CLE_VIE, String(minutes)); } catch (e) { /* rien */ }
  },

  // Ajoute une fusion. Renvoie l'entrée créée.
  async ajouter(recette, titre, parent, vignette, demo, ageMinutes, auteur) {
    const entree = {
      id: this.prochainId,
      recette: recette.versObjet(),
      titre: titre || '',
      auteur: auteur || 'Anonyme',
      parent: parent || null,
      creeLe: Date.now() - (ageMinutes || 0) * 60000,
      remix: 0,
      vignette: vignette,
      demo: demo || false
    };
    if (partage.actif()) {                      // la base donne le numéro officiel
      try {
        const reponse = await partage.requete('POST', 'fusions', {
          recette: entree.recette, titre: entree.titre, auteur: entree.auteur, parent: entree.parent,
          cree_le: entree.creeLe, vignette: entree.vignette, demo: entree.demo
        }, { 'Prefer': 'return=representation' });
        entree.id = reponse[0].id;
        partage.etat = 'en ligne';
      } catch (e) {
        partage.etat = 'hors ligne';
        console.warn('Fusion gardée sur cet appareil seulement', e);
      }
    }
    this.prochainId = Math.max(this.prochainId, entree.id) + 1;
    this.liste.push(entree);
    this.recalculerReprises();
    this.sauver();
    return entree;
  },

  trouver(id) {
    for (const e of this.liste) {
      if (e.id === id) return e;
    }
    return null;
  },

  // Âge en minutes
  age(entree) {
    return (Date.now() - entree.creeLe) / 60000;
  },

  // Opacité de la vignette : 1 = toute neuve, 0.1 = presque évaporée
  opacite(entree) {
    if (this.vieMinutes === 0) return 1;
    return limiter(1 - this.age(entree) / this.vieMinutes, 0.1, 1);
  },

  // L'image a-t-elle fini de s'évaporer ? (seule la recette reste)
  evaporee(entree) {
    return this.vieMinutes !== 0 && this.age(entree) >= this.vieMinutes;
  },

  // Chaîne des parents : [grand-parent, parent, ...]
  filiation(entree) {
    const chaine = [];
    let courant = entree;
    while (courant && courant.parent && chaine.length < 5) {
      chaine.unshift(courant.parent);
      courant = this.trouver(courant.parent);
    }
    return chaine;
  },

  // Quelques fusions de démonstration pour que le mur ne soit pas vide au premier lancement.
  // "base: 1" = cette fusion AJOUTE des traces à la fusion n°1.
  async semer() {
    if (this.liste.length > 0) return;
    const modeles = [
      { traces: [2, 4],  poids: [60, 40], mode: 'difference', valeurs: { force: 80, seuil: 0,  pixels: 1, grain: 10 }, couleur: 'nb',       age: 540, auteur: 'Anonyme' },
      { traces: [1, 2],  poids: [50, 50], mode: 'tissage',    valeurs: { force: 55, seuil: 0,  pixels: 1, grain: 25 }, couleur: 'nb',       age: 300, auteur: 'Anonyme' },
      { traces: [4, 5],  poids: [35, 65], mode: 'mapping',    valeurs: { force: 70, seuil: 0,  pixels: 1, grain: 0 },  couleur: 'nb',       age: 170, auteur: 'Anonyme' },
      { base: 1, traces: [5], poids: [55, 45], mode: 'difference', valeurs: { force: 85, seuil: 0,  pixels: 4, grain: 30 }, couleur: 'nb',       age: 80,  auteur: 'Anonyme' },
      { traces: [5, 2],  poids: [70, 30], mode: 'tissage',    valeurs: { force: 80, seuil: 0,  pixels: 1, grain: 5 },  couleur: 'original', age: 25,  auteur: 'Anonyme' },
      { traces: [1, 4],  poids: [20, 80], mode: 'mapping',    valeurs: { force: 90, seuil: 0,  pixels: 8, grain: 15 }, couleur: 'nb',       age: 6,   auteur: 'Anonyme' },
      { base: 5, traces: [4], poids: [60, 40], mode: 'tissage',    valeurs: { force: 60, seuil: 0,  pixels: 1, grain: 10 }, couleur: 'nb',       age: 2,   auteur: 'Anonyme' }
    ];
    const crees = [];
    for (const m of modeles) {
      const baseId = m.base ? crees[m.base - 1].id : null;
      const recette = new Recette({ base: baseId, traces: m.traces, poids: m.poids, mode: m.mode, valeurs: m.valeurs, couleur: m.couleur });
      const vignette = fabriquerVignette(rendreCanvas(recette, 300), 240);
      crees.push(await this.ajouter(recette, '', baseId, vignette, true, m.age, m.auteur));
    }
  }
};
