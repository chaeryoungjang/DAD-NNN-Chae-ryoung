// ============================================================
//  data.js : la liste des traces + la classe Trace
//  Pour ajouter une photo : ajouter une ligne dans LISTE_TRACES
//  et mettre les deux fichiers dans images/ : textureN_1.jpg (couleur) et textureN_2.jpg (noir&blanc).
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
  { id: 1, fichier: 'texture1', nom: 'Poussière', type: 'poussière', lieu: 'à compléter', geste: 'à compléter', duree: 'à compléter', date: 'à compléter' },
  { id: 2, fichier: 'texture2', nom: 'Empreinte murale', type: 'empreinte', lieu: 'mur', geste: 'à compléter', duree: 'à compléter', date: 'à compléter' },
  { id: 3, fichier: 'texture3', nom: 'Empreinte de terre', type: 'empreinte', lieu: 'sol', geste: 'à compléter', duree: 'à compléter', date: 'à compléter' },
  { id: 4, fichier: 'texture4', nom: 'Gouttes', type: 'eau', lieu: 'à compléter', geste: 'à compléter', duree: 'à compléter', date: 'à compléter' },
  { id: 5, fichier: 'texture5', nom: 'Bulles de savon', type: 'eau', lieu: 'à compléter', geste: 'à compléter', duree: 'à compléter', date: 'à compléter' },
  { id: 6, fichier: 'texture6', nom: 'Trace de rosée', type: 'eau', lieu: 'à compléter', geste: 'à compléter', duree: 'à compléter', date: 'à compléter' },
  { id: 7, fichier: 'texture7', nom: 'Trace de terre', type: 'terre', lieu: 'sol', geste: 'à compléter', duree: 'à compléter', date: 'à compléter' },
  { id: 8, fichier: 'texture8', nom: 'Auréole de tasse', type: 'eau', lieu: 'à compléter', geste: 'à compléter', duree: 'à compléter', date: 'à compléter' },
  { id: 9, fichier: 'texture9', nom: 'Trace de ruban adhésif', type: 'adhésif', lieu: 'à compléter', geste: 'à compléter', duree: 'à compléter', date: 'à compléter' },
  { id: 10, fichier: 'texture10', nom: 'Buée', type: 'eau', lieu: 'fenêtre', geste: 'à compléter', duree: 'à compléter', date: 'à compléter' },
  { id: 11, fichier: 'texture11', nom: 'Crachat', type: 'salive', lieu: 'rue', geste: 'à compléter', duree: 'à compléter', date: 'à compléter' },
  { id: 12, fichier: 'texture12', nom: 'Trace de roue', type: 'empreinte', lieu: 'sol', geste: 'à compléter', duree: 'à compléter', date: 'à compléter' },
  { id: 13, fichier: 'texture13', nom: 'Eau mi-séchée', type: 'eau', lieu: 'mur', geste: 'à compléter', duree: 'à compléter', date: 'à compléter' },
  { id: 14, fichier: 'texture14', nom: 'Feuilles mortes', type: 'feuille', lieu: 'rue', geste: 'à compléter', duree: 'à compléter', date: 'à compléter' },
  { id: 15, fichier: 'texture15', nom: 'Cendre de cigarette', type: 'cendre', lieu: 'à compléter', geste: 'à compléter', duree: 'à compléter', date: 'à compléter' },
  { id: 16, fichier: 'texture16', nom: 'Crotte écrasée', type: 'matière', lieu: 'rue', geste: 'à compléter', duree: 'à compléter', date: 'à compléter' },
  { id: 17, fichier: 'texture17', nom: 'Trace d’eau', type: 'eau', lieu: 'rue', geste: 'à compléter', duree: 'à compléter', date: 'à compléter' },
  { id: 18, fichier: 'texture18', nom: 'Chewing-gum', type: 'gomme', lieu: 'mur', geste: 'à compléter', duree: 'à compléter', date: 'à compléter' }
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
    // _2 = noir et blanc, _1 = couleur. On prend la photo intégrée dans images.js si elle existe :
    // l'écran affiche alors les photos même si le dossier images/ est incomplet (double-clic sur index.html).
    this.urlNB = lienImage('images/' + infos.fichier + '_2.jpg');
    this.urlCouleur = lienImage('images/' + infos.fichier + '_1.jpg');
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
// Donne la photo intégrée (images.js) si elle existe, sinon le chemin du fichier
function lienImage(chemin) {
  return (typeof IMAGES_DATA !== 'undefined' && IMAGES_DATA[chemin]) ? IMAGES_DATA[chemin] : chemin;
}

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
