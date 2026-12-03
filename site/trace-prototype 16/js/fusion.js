// ============================================================
//  fusion.js : le cœur du projet.
//  Prend une RECETTE (quelles traces, quel mode, quelles valeurs)
//  et fabrique l'image fusionnée, pixel par pixel.
//  Même recette + même "graine" = toujours la même image.
// ============================================================

// Les trois modes de fusion
const MODES = {
  difference: { nom: 'Différence', aide: 'Les zones où les traces diffèrent s’allument.' },
  tissage:    { nom: 'Tissage',    aide: 'Les traces sont tissées en bandes ondulées.' },
  mapping:    { nom: 'Mapping',    aide: 'La 1re trace déforme les autres selon sa lumière.' }
};

const COULEURS = {
  nb:       'N&B',
  deuxtons: '2 tons',
  original: 'Original'
};

// Les deux encres du mode "2 tons" (encre sombre, papier clair)
const ENCRE = [14, 54, 214];
const PAPIER = [247, 251, 251];

// ---------- Recette ----------------------------------------
// Une recette = tout ce qu'il faut pour refaire une image.
class Recette {
  constructor(donnees) {
    this.base = donnees.base || null;             // numéro d'une fusion de l'archive sur laquelle on AJOUTE des traces (ou null)
    this.traces = donnees.traces;                 // liste de numéros de traces, ex. [3, 1, 7]
    this.poids = donnees.poids;                   // parts en % : d'abord la base (s'il y en a une), puis chaque trace, ex. [70, 30]
    this.mode = donnees.mode || 'difference';
    this.valeurs = donnees.valeurs || { force: 60, seuil: 0, pixels: 1, grain: 20 };
    this.couleur = donnees.couleur || 'nb';
    this.inverser = donnees.inverser || false;
    this.graine = donnees.graine || Math.floor(Math.random() * 1e9);
  }

  // Version "texte" de la recette, utilisée pour l'archive
  versObjet() {
    return {
      base: this.base,
      traces: this.traces,
      poids: this.poids,
      mode: this.mode,
      valeurs: this.valeurs,
      couleur: this.couleur,
      inverser: this.inverser,
      graine: this.graine
    };
  }

  // Ex. "fusion #12 + #01 + #07"
  texte() {
    const morceaux = this.traces.map((id) => '#' + String(id).padStart(2, '0'));
    if (this.base) morceaux.unshift('fusion #' + this.base);
    return morceaux.join(' + ');
  }
}

// ---------- Fonctions de base ------------------------------

// Transforme [70, 30] en [0.7, 0.3] (la somme fait toujours 1)
function normaliser(poids) {
  let total = 0;
  for (const p of poids) total += p;
  if (total === 0) return poids.map(() => 1 / poids.length);
  return poids.map((p) => p / total);
}

// Générateur de hasard avec graine (donne toujours la même suite pour la même graine)
function creerHasard(graine) {
  let a = graine >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function limiter(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

function melanger(a, b, t) {
  return a + (b - a) * t;
}

// ---------- Lecture des pixels d'une trace -----------------
// On garde les pixels en mémoire pour ne pas les recalculer à chaque fois.
const cachePixels = new Map();

// Normalisation par le code (remplace le travail dans Photoshop) :
// on étire la plage de lumière pour que même une photo très sombre soit exploitable.
function etirerLumiere(px) {
  const histo = new Array(256).fill(0);
  let nb = 0;
  for (let i = 0; i < px.length; i += 4) {
    const y = Math.round(px[i] * 0.299 + px[i + 1] * 0.587 + px[i + 2] * 0.114);
    histo[y]++;
    nb++;
  }
  // on cherche le niveau qui laisse 0,5 % des pixels au-dessus
  let cumul = 0;
  let haut = 255;
  for (let v = 255; v >= 0; v--) {
    cumul += histo[v];
    if (cumul > nb * 0.005) { haut = v; break; }
  }
  haut = Math.max(haut, 40);                      // évite de trop amplifier
  const gain = 255 / haut;
  const sortie = new Uint8ClampedArray(px.length);
  for (let i = 0; i < px.length; i += 4) {
    sortie[i] = px[i] * gain;
    sortie[i + 1] = px[i + 1] * gain;
    sortie[i + 2] = px[i + 2] * gain;
    sortie[i + 3] = 255;
  }
  return sortie;
}

function pixelsDe(trace, couleur, taille) {
  const version = couleur === 'original' ? 'c' : 'n';
  const cle = trace.id + version + taille;
  if (!cachePixels.has(cle)) {
    const img = version === 'c' ? trace.imgCouleur : trace.imgNB;
    cachePixels.set(cle, etirerLumiere(lirePixelsBruts(img, taille)));
  }
  return cachePixels.get(cle);
}

// Les "sources" d'une recette : la fusion de base (si elle existe) puis les traces.
// Une fusion de base est recalculée à partir de SA recette : c'est ce qui permet d'ajouter à une fusion existante.
function sourcesDe(recette, taille) {
  const liste = [];
  if (recette.base) liste.push(pixelsFusion(recette.base, taille));
  for (const id of recette.traces) liste.push(pixelsDe(trouverTrace(id), recette.couleur, taille));
  return liste;
}

function pixelsFusion(id, taille) {
  const cle = 'f' + id + '-' + taille;
  if (!cachePixels.has(cle)) {
    const entree = archive.trouver(id);
    if (entree) {
      cachePixels.set(cle, fusionner(new Recette(entree.recette), taille).data);
    } else {
      cachePixels.set(cle, new Uint8ClampedArray(taille * taille * 4).fill(128));   // fusion introuvable : gris neutre
    }
  }
  return cachePixels.get(cle);
}

// Image (canvas) d'une fusion de l'archive, gardée en mémoire
const cacheCanvasFusion = new Map();
function canvasFusion(id) {
  if (!cacheCanvasFusion.has(id)) {
    const entree = archive.trouver(id);
    cacheCanvasFusion.set(id, entree ? rendreCanvas(new Recette(entree.recette), CONFIG.TAILLE_TRAVAIL) : document.createElement('canvas'));
  }
  return cacheCanvasFusion.get(id);
}

// ---------- La fusion --------------------------------------
// Renvoie un objet ImageData de taille × taille pixels.
function fusionner(recette, taille) {
  const sources = sourcesDe(recette, taille);
  const poids = normaliser(recette.poids);
  while (poids.length < sources.length) poids.push(0.1);   // sécurité si une recette est incomplète
  const v = recette.valeurs;
  const force = v.force / 100;
  const echelle = taille / CONFIG.TAILLE_TRAVAIL;     // pour que le rendu garde le même aspect en grand
  const bloc = Math.max(1, Math.round(v.pixels * echelle));
  const hasard = creerHasard(recette.graine);
  const sortie = new ImageData(taille, taille);
  const out = sortie.data;
  const rgb = [0, 0, 0];                               // couleur calculée pour un pixel
  const maxPoids = Math.max(...poids);

  // On parcourt l'image bloc par bloc (un bloc = 1 pixel si "Pixels" est au minimum)
  for (let by = 0; by < taille; by += bloc) {
    for (let bx = 0; bx < taille; bx += bloc) {

      // 1) Calcul de la couleur selon le mode
      if (recette.mode === 'difference') {
        calculerDifference(sources, poids, maxPoids, force, bx, by, taille, rgb);
      } else if (recette.mode === 'tissage') {
        calculerTissage(sources, poids, force, echelle, bx, by, taille, rgb);
      } else {
        calculerMapping(sources, poids, force, echelle, bx, by, taille, rgb);
      }

      // 2) Grain (bruit aléatoire)
      if (v.grain > 0) {
        const bruit = (hasard() - 0.5) * v.grain * 2.2;
        rgb[0] += bruit; rgb[1] += bruit; rgb[2] += bruit;
      }

      // 3) Couleur finale : N&B, 2 tons ou Original
      const lum = limiter(rgb[0] * 0.299 + rgb[1] * 0.587 + rgb[2] * 0.114, 0, 255);
      let r = rgb[0], g = rgb[1], b = rgb[2];
      if (recette.couleur !== 'original') {
        r = g = b = lum;
      }

      // 4) Seuil : tout ou rien (0 = désactivé)
      if (v.seuil > 0) {
        const limite = v.seuil * 2.55;
        if (recette.couleur === 'original') {
          const facteur = lum > limite ? 1 : 0.12;
          r *= facteur; g *= facteur; b *= facteur;
        } else {
          r = g = b = lum > limite ? 255 : 0;
        }
      }

      // 5) "2 tons" : la lumière choisit entre l'encre et le papier
      if (recette.couleur === 'deuxtons') {
        const t = r / 255;
        r = melanger(ENCRE[0], PAPIER[0], t);
        g = melanger(ENCRE[1], PAPIER[1], t);
        b = melanger(ENCRE[2], PAPIER[2], t);
      }

      // 6) Inversion
      if (recette.inverser) {
        r = 255 - r; g = 255 - g; b = 255 - b;
      }

      // 7) On remplit le bloc
      for (let y = by; y < Math.min(by + bloc, taille); y++) {
        for (let x = bx; x < Math.min(bx + bloc, taille); x++) {
          const i = (y * taille + x) * 4;
          out[i] = r; out[i + 1] = g; out[i + 2] = b; out[i + 3] = 255;
        }
      }
    }
  }
  return sortie;
}

// ----- Mode 1 : Différence ---------------------------------
// |part de la 1re trace − part des autres|. "force" règle le mélange
// entre une moyenne douce (0) et la différence pure (100).
function calculerDifference(sources, poids, maxPoids, force, x, y, taille, rgb) {
  const i = (y * taille + x) * 4;
  for (let c = 0; c < 3; c++) {
    let moyenne = 0;
    let autres = 0;
    for (let k = 0; k < sources.length; k++) {
      moyenne += sources[k][i + c] * poids[k];
      if (k > 0) autres += sources[k][i + c] * poids[k];
    }
    const diff = Math.min(255, 1.5 * Math.abs(sources[0][i + c] * poids[0] - autres) / maxPoids);   // x1.5 : plus de contraste
    rgb[c] = melanger(moyenne, diff, force);
  }
}

// ----- Mode 2 : Tissage ------------------------------------
// Chaque trace occupe une bande dont la largeur dépend de sa part.
// La bande ondule : plus "force" est grand, plus elle est fine et ondulée.
function calculerTissage(sources, poids, force, echelle, x, y, taille, rgb) {
  const periode = melanger(140, 28, force) * echelle;
  const onde = Math.sin(y / (40 * echelle)) * force * 36 * echelle;
  let u = (x + onde) % periode;
  if (u < 0) u += periode;
  // on cherche dans quelle bande tombe u
  let debut = 0;
  let choisie = sources.length - 1;
  for (let k = 0; k < sources.length; k++) {
    debut += poids[k] * periode;
    if (u < debut) { choisie = k; break; }
  }
  const i = (y * taille + x) * 4;
  rgb[0] = sources[choisie][i];
  rgb[1] = sources[choisie][i + 1];
  rgb[2] = sources[choisie][i + 2];
}

// ----- Mode 3 : Mapping ------------------------------------
// La luminosité de la 1re trace décale l'endroit où l'on lit les autres.
function calculerMapping(sources, poids, force, echelle, x, y, taille, rgb) {
  const i = (y * taille + x) * 4;
  const carte = sources[0];
  const lumCarte = (carte[i] * 0.299 + carte[i + 1] * 0.587 + carte[i + 2] * 0.114) / 255;
  const amplitude = poids[0] * 2 * force * 160 * echelle;
  const dx = (lumCarte - 0.5) * amplitude;
  const dy = (0.5 - lumCarte) * amplitude * 0.6;
  const xs = Math.round(limiter(x + dx, 0, taille - 1));
  const ys = Math.round(limiter(y + dy, 0, taille - 1));
  const j = (ys * taille + xs) * 4;

  // moyenne des autres traces (lues à l'endroit décalé)
  let somme = 0;
  const m = [0, 0, 0];
  for (let k = 1; k < sources.length; k++) {
    somme += poids[k];
    for (let c = 0; c < 3; c++) m[c] += sources[k][j + c] * poids[k];
  }
  const partCarte = poids[0] * 0.5;                // on garde un peu de la 1re trace visible
  for (let c = 0; c < 3; c++) {
    const deplacee = somme > 0 ? m[c] / somme : carte[i + c];
    rgb[c] = melanger(deplacee, carte[i + c], partCarte);
  }
}

// ---------- Outils pour afficher / exporter -----------------

// Fusionne et dessine le résultat dans un canvas neuf
function rendreCanvas(recette, taille) {
  const c = document.createElement('canvas');
  c.width = taille;
  c.height = taille;
  c.getContext('2d').putImageData(fusionner(recette, taille), 0, 0);
  return c;
}

// Petit JPEG (texte base64) pour l'archive
function fabriquerVignette(canvas, cote) {
  const petit = document.createElement('canvas');
  petit.width = cote;
  petit.height = cote;
  petit.getContext('2d').drawImage(canvas, 0, 0, cote, cote);
  return petit.toDataURL('image/jpeg', 0.78);
}
