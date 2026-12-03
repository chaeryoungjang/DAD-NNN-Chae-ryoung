// ============================================================
//  data.js : la liste des traces + la classe Trace
//  Pour ajouter une photo : ajouter une ligne dans LISTE_TRACES
//  et mettre les deux fichiers dans images/ (noir&blanc + couleur).
// ============================================================

// --- Réglages généraux (faciles à modifier) -----------------
const CONFIG = {
  TAILLE_TRAVAIL: 600,     // résolution du calcul de fusion (px)
  TAILLE_EXPORT: 1200,     // résolution du PNG téléchargé (px)
  MAX_TRACES: 3,           // nombre maximum de traces fusionnées
  DUREE_FUSION: 2800,      // durée de l'animation de fusion (ms)
  PART_MIN: 10,            // part minimale (en %) de chaque élément dans une fusion : jamais 0 %, jamais 100 %
  VIE_PAR_DEFAUT_MIN: 360  // durée de vie d'une fusion dans l'archive (minutes). 0 = jamais d'évaporation (option A)
};

// --- Les traces : une ligne par photo ------------------------
// "à compléter" = information que tu connais et pas moi.
const LISTE_TRACES = [
  { id: 1, fichier: 'texture_01', nom: 'Poussière', type: 'poussière', lieu: 'à compléter', geste: 'à compléter', duree: 'à compléter', date: 'à compléter' },
  { id: 2, fichier: 'texture_02', nom: 'Tache murale', type: 'tache', lieu: 'à compléter', geste: 'à compléter', duree: 'à compléter', date: 'à compléter' },
  { id: 8, fichier: 'texture_08', nom: 'Terre', type: 'terre', lieu: 'à compléter', geste: 'à compléter', duree: 'à compléter', date: 'à compléter' },
  { id: 9, fichier: 'texture_09', nom: 'Gouttes', type: 'eau', lieu: 'à compléter', geste: 'à compléter', duree: 'à compléter', date: 'à compléter' },
  { id: 10, fichier: 'texture_10', nom: 'Mousse', type: 'mousse', lieu: 'à compléter', geste: 'à compléter', duree: 'à compléter', date: 'à compléter' },
  { id: 11, fichier: 'texture_11', nom: 'Rosée froide', type: 'rosée', lieu: 'à compléter', geste: 'à compléter', duree: 'à compléter', date: 'à compléter' },
  { id: 12, fichier: 'texture_12', nom: 'Trace de terre', type: 'terre', lieu: 'à compléter', geste: 'à compléter', duree: 'à compléter', date: 'à compléter' }
];

// --- Classe Trace : une photo + ses informations -------------
class Trace {
  constructor(infos) {
    this.id = infos.id;
    this.nom = infos.nom;
    this.type = infos.type;
    this.lieu = infos.lieu;
    this.geste = infos.geste;
    this.duree = infos.duree;
    this.date = infos.date;
    this.urlNB = 'images/' + infos.fichier + '.jpg';
    this.urlCouleur = 'images/' + infos.fichier + '_color.jpg';
    this.imgNB = null;       // rempli par charger()
    this.imgCouleur = null;
    this.stats = { luminosite: 0.5, contraste: 0.5, rugosite: 0.5 }; // utilisé par le son
  }

  // Numéro affiché : "#03"
  etiquette() {
    return '#' + String(this.id).padStart(2, '0');
  }

  // Charge les deux images, puis calcule les statistiques
  charger() {
    return Promise.all([chargerImage(this.urlNB), chargerImage(this.urlCouleur)]).then((images) => {
      this.imgNB = images[0];
      this.imgCouleur = images[1];
      this.analyser();
    });
  }

  // Mesure 3 choses sur l'image (en petit, 96 px) :
  //  luminosité moyenne, contraste (écart-type), rugosité (différence entre voisins)
  analyser() {
    const n = 96;
    const px = lirePixelsBruts(this.imgNB, n);
    let somme = 0;
    const lum = [];
    for (let i = 0; i < px.length; i += 4) {
      const y = px[i] * 0.299 + px[i + 1] * 0.587 + px[i + 2] * 0.114;
      lum.push(y);
      somme += y;
    }
    const moyenne = somme / lum.length;
    let variance = 0;
    let rugosite = 0;
    for (let i = 0; i < lum.length; i++) {
      variance += (lum[i] - moyenne) * (lum[i] - moyenne);
      if (i % n !== n - 1) {                    // pas au bord droit
        rugosite += Math.abs(lum[i] - lum[i + 1]);
      }
    }
    this.lum96 = lum.map((v) => v / 255);          // luminance de chaque point (sert à la sonde du survol)
    this.stats.luminosite = moyenne / 255;
    this.stats.contraste = Math.min(1, Math.sqrt(variance / lum.length) / 80);
    this.stats.rugosite = Math.min(1, (rugosite / lum.length) / 25);
  }
}

// --- Petites fonctions utilitaires ---------------------------
function chargerImage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Image introuvable : ' + url));
    img.src = (typeof IMAGES_DATA !== 'undefined' && IMAGES_DATA[url]) ? IMAGES_DATA[url] : url;   // photo intégrée si disponible
  });
}

// Dessine l'image dans un canvas invisible et renvoie ses pixels (liste R,G,B,A,R,G,B,A...)
function lirePixelsBruts(img, taille) {
  const c = document.createElement('canvas');
  c.width = taille;
  c.height = taille;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(img, 0, 0, taille, taille);
  return ctx.getImageData(0, 0, taille, taille).data;
}

// Cherche une trace dans la liste à partir de son numéro
function trouverTrace(id) {
  for (const t of TOUTES_LES_TRACES) {
    if (t.id === id) return t;
  }
  return null;
}

const TOUTES_LES_TRACES = LISTE_TRACES.map((infos) => new Trace(infos));
