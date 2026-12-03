// ============================================================
//  son.js : le son de la fusion (Web Audio API)
//  Un bruit blanc passe dans un filtre : la lumière, le contraste
//  et le grain des traces règlent le filtre et le volume.
//  Une onde sinusoïdale grave suit la luminosité.
// ============================================================

class Son {
  constructor() {
    this.ctx = null;        // créé au premier clic (obligatoire dans les navigateurs)
    this.actif = true;      // l'utilisateur peut couper le son
    this.frequenceCible = 600;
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

    // 2 secondes de bruit blanc, jouées en boucle
    const longueur = this.ctx.sampleRate * 2;
    const tampon = this.ctx.createBuffer(1, longueur, this.ctx.sampleRate);
    const donnees = tampon.getChannelData(0);
    for (let i = 0; i < longueur; i++) donnees[i] = Math.random() * 2 - 1;
    this.bruit = this.ctx.createBufferSource();
    this.bruit.buffer = tampon;
    this.bruit.loop = true;

    this.filtre = this.ctx.createBiquadFilter();
    this.filtre.type = 'bandpass';
    this.filtre.frequency.value = 600;
    this.gainBruit = this.ctx.createGain();
    this.gainBruit.gain.value = 0;

    this.onde = this.ctx.createOscillator();
    this.onde.type = 'sine';
    this.onde.frequency.value = 80;
    this.gainOnde = this.ctx.createGain();
    this.gainOnde.gain.value = 0;

    this.maitre = this.ctx.createGain();
    this.maitre.gain.value = 0;
    this.analyseur = this.ctx.createAnalyser();
    this.analyseur.fftSize = 64;

    this.bruit.connect(this.filtre);
    this.filtre.connect(this.gainBruit);
    this.gainBruit.connect(this.maitre);
    this.onde.connect(this.gainOnde);
    this.gainOnde.connect(this.maitre);
    this.maitre.connect(this.analyseur);
    this.analyseur.connect(this.ctx.destination);
    this.bruit.start();
    this.onde.start();
  }

  // Règle le son. Toutes les valeurs vont de 0 à 1.
  regler(luminosite, contraste, grain, force) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const freq = 140 * Math.pow(2, luminosite * 4.6);       // 140 Hz → ~3400 Hz
    this.frequenceCible = freq;
    this.filtre.frequency.setTargetAtTime(freq, t, 0.08);
    this.filtre.Q.setTargetAtTime(0.7 + contraste * 7, t, 0.08);
    this.gainBruit.gain.setTargetAtTime(0.05 + grain * 0.35 + force * 0.1, t, 0.08);
    this.onde.frequency.setTargetAtTime(50 + luminosite * 200, t, 0.1);
    this.gainOnde.gain.setTargetAtTime(0.04 + force * 0.1, t, 0.1);
    this.maitre.gain.setTargetAtTime(this.actif ? 0.55 : 0, t, 0.05);
  }

  // Pendant la fusion : le filtre monte puis redescend
  balayage(dureeMs) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const d = dureeMs / 1000;
    const f = this.frequenceCible;
    this.filtre.frequency.cancelScheduledValues(t);
    this.filtre.frequency.setValueAtTime(f * 0.3, t);
    this.filtre.frequency.exponentialRampToValueAtTime(f * 3, t + d * 0.7);
    this.filtre.frequency.exponentialRampToValueAtTime(f, t + d);
  }

  // Fondu vers le silence (quand on quitte le labo)
  couper() {
    if (!this.ctx) return;
    this.maitre.gain.setTargetAtTime(0, this.ctx.currentTime, 0.1);
  }

  activer(oui) {
    this.actif = oui;
    if (this.ctx && !oui) this.couper();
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
