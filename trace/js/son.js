// ============================================================
//  son.js : le son de la fusion (Web Audio API)
//
//  PRINCIPE : l'image finale est lue comme une PARTITION.
//   - une ligne bleue parcourt l'image de gauche à droite (c'est le temps) ;
//   - la hauteur dans l'image donne la hauteur de la note : en haut = aigu, en bas = grave ;
//   - plus un endroit de l'image est clair, plus la note est forte.
//  Comme le son vient des pixels de la fusion, chaque fusion sonne différemment.
//  (Même idée que le « son optique » et que le synthétiseur ANS, où l'on dessine le son.)
// ============================================================

const SON_LIGNES = 20;        // nombre de notes (hauteurs) que l'on peut entendre
const SON_COLONNES = 96;      // nombre d'instants dans la lecture
const SON_DUREE = 9;          // secondes pour parcourir l'image (puis on recommence)
const SON_DEGRES = [0, 3, 5, 7, 10];   // gamme pentatonique mineure : les notes vont bien ensemble

class Son {
  constructor() {
    this.ctx = null;        // créé au premier clic (obligatoire dans les navigateurs)
    this.actif = true;      // l'utilisateur peut couper le son
    this.partition = null;  // tableau [colonne][ligne] de volumes entre 0 et 1
    this.lecture = false;
    this.debut = 0;
  }

  // À appeler après un clic de l'utilisateur
  demarrer() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return;
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    this.ctx = new AudioCtx();

    this.maitre = this.ctx.createGain();
    this.maitre.gain.value = 0.5;
    this.compresseur = this.ctx.createDynamicsCompressor();   // évite que les accords saturent
    this.analyseur = this.ctx.createAnalyser();
    this.analyseur.fftSize = 64;
    this.maitre.connect(this.compresseur);
    this.compresseur.connect(this.analyseur);
    this.analyseur.connect(this.ctx.destination);

    // une voix (oscillateur + volume) par ligne de l'image
    this.voix = [];
    for (let i = 0; i < SON_LIGNES; i++) {
      const demiTons = 12 * Math.floor(i / SON_DEGRES.length) + SON_DEGRES[i % SON_DEGRES.length];
      const o = this.ctx.createOscillator();
      o.type = 'sine';
      o.frequency.value = 110 * Math.pow(2, demiTons / 12);       // La grave (110 Hz) vers l'aigu
      const g = this.ctx.createGain();
      g.gain.value = 0;
      o.connect(g);
      g.connect(this.maitre);
      o.start();
      this.voix.push(g);
    }
  }

  // Transforme l'image en partition : on mesure la clarté de chaque case (colonne × ligne)
  lireImage(canvas) {
    const L = canvas.width, H = canvas.height;
    const px = canvas.getContext('2d').getImageData(0, 0, L, H).data;
    const bw = L / SON_COLONNES, bh = H / SON_LIGNES;
    const clarte = [];
    const toutes = [];
    for (let c = 0; c < SON_COLONNES; c++) {
      const col = [];
      for (let r = 0; r < SON_LIGNES; r++) {
        let somme = 0, n = 0;
        for (let y = Math.floor(r * bh); y < Math.floor((r + 1) * bh); y += 2) {
          for (let x = Math.floor(c * bw); x < Math.floor((c + 1) * bw); x += 2) {
            const i = (y * L + x) * 4;
            somme += px[i] * 0.299 + px[i + 1] * 0.587 + px[i + 2] * 0.114;
            n++;
          }
        }
        const v = n ? somme / n / 255 : 0;
        col.push(v);
        toutes.push(v);
      }
      clarte.push(col);
    }
    // On ne garde que les zones les plus claires (sinon tout sonnerait en même temps)
    toutes.sort((a, b) => a - b);
    const bas = toutes[Math.floor(toutes.length * 0.75)];
    const haut = toutes[Math.floor(toutes.length * 0.995)];
    const ecart = haut - bas;
    this.partition = clarte.map((col) => col.map((v) => (ecart < 0.004 ? 0 : Math.min(1, Math.max(0, (v - bas) / ecart)))));
  }

  // Lance la lecture de l'image (en boucle)
  lire(canvas) {
    if (!this.ctx) return;
    this.lireImage(canvas);
    this.lecture = true;
    this.debut = this.ctx.currentTime;
  }

  // Position de la ligne bleue (0 = bord gauche, 1 = bord droit), ou -1 si rien ne joue
  position() {
    if (!this.ctx || !this.lecture || !this.actif) return -1;
    return ((this.ctx.currentTime - this.debut) % SON_DUREE) / SON_DUREE;
  }

  // À appeler à chaque image de l'animation : règle le volume de chaque note
  suivre() {
    const pos = this.position();
    if (pos < 0 || !this.partition) return;
    const t = this.ctx.currentTime;
    const col = this.partition[Math.min(SON_COLONNES - 1, Math.floor(pos * SON_COLONNES))];
    for (let r = 0; r < SON_LIGNES; r++) {
      // la ligne 0 de l'image (en haut) joue la note la plus aiguë
      const volume = col[SON_LIGNES - 1 - r];
      this.voix[r].gain.setTargetAtTime(volume * volume * 0.16, t, 0.05);
    }
  }

  // Silence (quand on quitte le résultat ou le labo)
  couper() {
    this.lecture = false;
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    for (const g of this.voix) g.gain.setTargetAtTime(0, t, 0.08);
  }

  activer(oui) {
    this.actif = oui;
    if (!oui) this.couper();
  }

  // Renvoie n valeurs 0..1 pour dessiner de petites barres
  niveaux(n) {
    const sortie = new Array(n).fill(0.05);
    if (!this.ctx || !this.actif) return sortie;
    const data = new Uint8Array(this.analyseur.frequencyBinCount);
    this.analyseur.getByteFrequencyData(data);
    for (let i = 0; i < n; i++) {
      sortie[i] = Math.max(0.05, data[i + 1] / 255);
    }
    return sortie;
  }
}
