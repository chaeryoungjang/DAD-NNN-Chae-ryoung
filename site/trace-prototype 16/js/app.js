// ============================================================
//  app.js : relie les écrans entre eux
//  Collection → Laboratoire (réglage, fusion, résultat) → Archive → Détail / Ajout
// ============================================================

const son = new Son();

// Tout ce que l'application "retient" à un instant donné
const CLE_CHERCHEUR = 'traces.chercheur.v1';

const etat = {
  vue: 'collection',
  chercheur: null,        // { nom, matricule }
  selection: [],          // numéros des traces envoyées au labo (2 à 3)
  traceOuverte: null,     // trace affichée dans le panneau d'informations
  labo: null,             // réglages en cours (voir nouveauLabo)
  tri: 'recentes',
  surligner: null,        // dernière fusion archivée (pour la montrer)
  detail: null            // fusion ouverte dans la fenêtre de détail
};

const ENCRE_UI = '#1A191E';

// Raccourcis pour écrire moins
const $ = (id) => document.getElementById(id);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

// Sécurité : on n'écrit jamais du texte tapé par l'utilisateur dans du HTML brut
function echapper(texte) {
  const d = document.createElement('div');
  d.textContent = texte;
  return d.innerHTML;
}

function afficherToast(message) {
  const t = $('toast');
  t.textContent = message;
  t.hidden = false;
  clearTimeout(afficherToast.minuteur);
  afficherToast.minuteur = setTimeout(() => { t.hidden = true; }, 2600);
}

function texteAge(minutes) {
  if (minutes < 1) return 'à l’instant';
  if (minutes < 60) return 'il y a ' + Math.round(minutes) + ' min';
  if (minutes < 1440) return 'il y a ' + Math.round(minutes / 60) + ' h';
  return 'il y a ' + Math.round(minutes / 1440) + ' j';
}

// ============================================================
//  DÉMARRAGE
// ============================================================
function chargerChercheur() {
  try {
    const brut = localStorage.getItem(CLE_CHERCHEUR);
    if (brut) etat.chercheur = JSON.parse(brut);
  } catch (e) {
    etat.chercheur = null;
  }
}

function sauverChercheur(nom) {
  const matricule = (etat.chercheur && etat.chercheur.matricule)
    ? etat.chercheur.matricule
    : 'ID #' + String(Math.floor(10 + Math.random() * 90)).padStart(3, '0');
  etat.chercheur = { nom: nom, matricule: matricule };
  try {
    localStorage.setItem(CLE_CHERCHEUR, JSON.stringify(etat.chercheur));
  } catch (e) { /* rien */ }
  carnet.charger(nom);                     // chaque nom a son carnet (aussi en ligne)
  majBadgeChercheur();
  carnet.synchroniser().then(() => { majBadgeChercheur(); });
}

function majBadgeChercheur() {
  const label = $('badge-chercheur-nom');
  if (!label) return;
  label.textContent = etat.chercheur ? etat.chercheur.nom : 'Chercheur';
  const g = carnet.grade();
  $('badge-grade').textContent = g.nom + ' · ' + g.points + (g.suivant ? '/' + g.suivant.points : '');
}

function ouvrirCarteChercheur() {
  const modale = $('modale-chercheur');
  const input = $('input-chercheur');
  const d = new Date();
  const dateStr = String(d.getDate()).padStart(2, '0') + '.' +
    String(d.getMonth() + 1).padStart(2, '0') + '.' + d.getFullYear();
  $('carte-date').textContent = dateStr;
  const mat = (etat.chercheur && etat.chercheur.matricule)
    ? etat.chercheur.matricule
    : 'ID #' + String(Math.floor(10 + Math.random() * 90)).padStart(3, '0');
  $('carte-matricule').textContent = mat;
  if (!etat.chercheur) etat.chercheur = { nom: '', matricule: mat };
  input.value = (etat.chercheur.nom && etat.chercheur.nom !== 'Anonyme') ? etat.chercheur.nom : '';
  majCarte();
  modale.hidden = false;
  setTimeout(() => input.focus(), 40);
}

// Grade, barre de progression et tampons du chercheur dont le nom est dans la case
function majCarte() {
  const nom = $('input-chercheur').value.trim() || 'Anonyme';
  const d = carnet.lire(nom);
  const g = carnet.grade(d);
  $('carte-grade-nom').textContent = g.nom + ' · ' + g.points + (g.suivant ? ' / ' + g.suivant.points : '');
  const debut = GRADES[g.indice].points;
  const part = g.suivant ? (g.points - debut) / (g.suivant.points - debut) : 1;
  $('carte-grade-barre').style.width = Math.round(part * 100) + '%';
  let html = '';
  for (const t of TAMPONS) {
    const obtenu = d.tampons.includes(t.id);
    html += '<span class="tampon-case' + (obtenu ? ' obtenu' : '') + '">' + t.nom + '</span>';
  }
  $('carte-tampons').innerHTML = html;
}

// Fait claquer les tampons en attente, un par un, au milieu de l'écran
function montrerTampons() {
  if (montrerTampons.enCours || carnet.attente.length === 0) return;
  const t = carnet.attente.shift();
  montrerTampons.enCours = true;
  const el = document.createElement('div');
  el.className = 'tampon' + (t.sous === 'promotion' ? ' promotion' : '');
  el.innerHTML = '<small>' + (t.sous === 'promotion' ? 'promu' : 'tampon') + '</small>' + echapper(t.titre);
  document.body.appendChild(el);
  setTimeout(() => {
    el.remove();
    montrerTampons.enCours = false;
    montrerTampons();
  }, 2200);
  majBadgeChercheur();
}

function fermerCarteChercheur() {
  $('modale-chercheur').hidden = true;
}

function demarrer() {
  Promise.all(TOUTES_LES_TRACES.map((t) => t.charger()))
    .then(() => {
      verifierLecturePixels();
      chargerChercheur();
      archive.charger();                             // copie locale tout de suite
      return archive.synchroniser()                  // puis le mur partagé, s'il est configuré
        .then(() => archive.semer());
    })
    .then(() => {
      construireInterface();
      majBadgeChercheur();
      dessinerGrilleTraces();
      dessinerPlateau();
      dessinerArchive();
      afficherVue('collection');
      ouvrirCarteChercheur();                        // la carte s'ouvre à chaque arrivée (le dernier nom est pré-rempli)
      requestAnimationFrame(boucle);
      const nomDepart = (etat.chercheur && etat.chercheur.nom) ? etat.chercheur.nom : 'Anonyme';
      carnet.charger(nomDepart);
      carnet.synchroniser().then(() => majBadgeChercheur());
      setInterval(async () => {                         // l'évaporation avance + on récupère les fusions des autres
        if (etat.vue === 'archive') {
          await archive.synchroniser();
          dessinerArchive();
        }
      }, 15000);
    })
    .catch((erreur) => {
      montrerAvertissement('Problème de chargement : ' + erreur.message);
    });
}

// Si les pixels sont bloqués par le navigateur, on prévient l'utilisateur.
function verifierLecturePixels() {
  try {
    lirePixelsBruts(TOUTES_LES_TRACES[0].imgNB, 4);
  } catch (e) {
    montrerAvertissement('Le navigateur bloque le calcul des images. Lancez « python3 outils/construire_images.py » puis rouvrez la page, ou utilisez un serveur local (VS Code « Live Server »).');
  }
}

function montrerAvertissement(texte) {
  const a = $('avertissement');
  a.textContent = texte;
  a.hidden = false;
}

// ============================================================
//  NAVIGATION
// ============================================================
function afficherVue(nom) {
  if (nom === 'labo' && !labo_possible()) {
    afficherToast('Choisissez d’abord 2 ou 3 traces dans la collection.');
    nom = 'collection';
  }
  const quitteLabo = etat.vue === 'labo' && nom !== 'labo';
  etat.vue = nom;
  for (const section of $$('.vue')) section.hidden = section.id !== 'vue-' + nom;
  for (const bouton of $$('.nav nav button')) bouton.classList.toggle('actif', bouton.dataset.vue === nom);
  if (quitteLabo) son.couper();
  if (nom === 'labo') ouvrirLabo();
  if (nom === 'archive') dessinerArchive();
}

// On peut entrer au labo avec 2 traces choisies, ou bien en AJOUTANT à une fusion existante
function labo_possible() {
  return (etat.labo !== null && etat.labo.base !== null) || etat.selection.length >= 2;
}

// ============================================================
//  ① COLLECTION et ② PANNEAU D'INFORMATIONS
// ============================================================
const TOTAL_EMPLACEMENTS = 20;

function fermerTrace() {
  etat.traceOuverte = null;
  $('panneau-trace').hidden = true;
  dessinerGrilleTraces();
}

// Met à jour seulement les classes (la grille n'est pas reconstruite : les transitions restent fluides)
function majGrilleTraces() {
  for (const tuile of $$('#grille-traces .tuile[data-id]')) {
    const id = +tuile.dataset.id;
    tuile.classList.toggle('choisie', etat.traceOuverte === id);
    tuile.classList.toggle('dans-labo', etat.selection.includes(id));
  }
}

function dessinerGrilleTraces() {
  const grille = $('grille-traces');
  if (grille.children.length > 0) { majGrilleTraces(); return; }     // déjà construite

  const rangeeHaut = document.createElement('div');
  rangeeHaut.className = 'rangee-traces';
  const rangeeBas = document.createElement('div');
  rangeeBas.className = 'rangee-traces';

  for (let i = 0; i < TOTAL_EMPLACEMENTS; i++) {
    const trace = TOUTES_LES_TRACES[i];
    const cible = i < 10 ? rangeeHaut : rangeeBas;

    if (trace) {
      const tuile = document.createElement('button');
      tuile.className = 'tuile';
      if (etat.traceOuverte === trace.id) tuile.classList.add('choisie');
      if (etat.selection.includes(trace.id)) tuile.classList.add('dans-labo');
      tuile.style.setProperty('--i', i);
      tuile.dataset.id = trace.id;
      tuile.innerHTML = '<img class="nb" alt="" src="' + trace.urlNB + '"><img class="co" alt="" src="' + trace.urlCouleur + '">' +
        '<span class="num">' + trace.etiquette() + '</span><span class="nom">' + echapper(trace.nom) + '</span>';
      tuile.addEventListener('click', () => {
        if (etat.traceOuverte === trace.id) {
          fermerTrace();
        } else {
          ouvrirTrace(trace.id);
        }
      });
      cible.appendChild(tuile);
    } else {
      const vide = document.createElement('div');
      vide.className = 'tuile vide-slot';
      vide.style.setProperty('--i', i);
      cible.appendChild(vide);
    }
  }

  grille.appendChild(rangeeHaut);
  grille.appendChild(rangeeBas);
}

function ouvrirTrace(id) {
  etat.traceOuverte = id;
  const trace = trouverTrace(id);
  const panneau = $('panneau-trace');
  panneau.hidden = false;

  const dedans = etat.selection.includes(id);
  const plein = etat.selection.length >= CONFIG.MAX_TRACES;
  const champs = [['Type', trace.type], ['Lieu', trace.lieu], ['Geste', trace.geste], ['Durée', trace.duree], ['Prise', trace.date]];
  let lignes = '';
  for (const [nom, valeur] of champs) {
    if (valeur === 'à compléter') continue;        // on n'affiche que ce qui est renseigné
    const classe = valeur === 'à compléter' ? ' class="aCompleter"' : '';
    lignes += '<div class="ligne-info"><span>' + nom + '</span><span' + classe + '>' + echapper(valeur) + '</span></div>';
  }
  panneau.innerHTML =
    '<img class="grande" alt="" src="' + trace.urlNB + '">' +
    '<div class="titre-panneau">' + trace.etiquette() + ' ' + echapper(trace.nom) + '</div>' +
    '<div>' + lignes + '</div>' +
    '<div class="actions"><button class="btn plein" id="btn-envoyer"' + (!dedans && plein ? ' disabled' : '') + '>' +
    (dedans ? 'Retirer du labo' : 'Envoyer au labo') + '</button>' +
    (!dedans && plein ? '<div class="muet petit">3 traces maximum.</div>' : '') + '</div>';
  $('btn-envoyer').addEventListener('click', () => basculerTrace(id));
  dessinerGrilleTraces();
}

function basculerTrace(id) {
  const position = etat.selection.indexOf(id);
  if (position >= 0) {
    etat.selection.splice(position, 1);            // on retire
  } else if (etat.selection.length < CONFIG.MAX_TRACES) {
    etat.selection.push(id);                       // on ajoute
  }
  dessinerPlateau();
  if (etat.traceOuverte !== null) ouvrirTrace(etat.traceOuverte);
}

function dessinerPlateau() {
  const zone = $('plateau');
  zone.innerHTML = '';
  for (let i = 0; i < CONFIG.MAX_TRACES; i++) {
    const c = document.createElement('button');
    c.className = 'case';
    const id = etat.selection[i];
    if (id !== undefined) {
      const t = trouverTrace(id);
      c.classList.add('pleine');
      c.style.backgroundImage = 'url(' + t.urlNB + ')';
      c.title = 'Retirer ' + t.etiquette();
      c.innerHTML = '<span class="cap">' + t.etiquette() + ' ' + echapper(t.nom) + '</span><span class="retirer">retirer ×</span>';
      c.addEventListener('click', () => basculerTrace(id));
    } else {
      c.innerHTML = '<span class="vide">+</span>';
      c.disabled = true;
    }
    zone.appendChild(c);
  }
  const n = etat.selection.length;
  $('compte-plateau').textContent = n + '/' + CONFIG.MAX_TRACES;
  $('aide-selection').textContent = n < 2 ? 'Choisissez 2 à 3 traces' : n + ' traces prêtes';
  $('btn-lancer').disabled = n < 2;
}

// ============================================================
//  ③ LABORATOIRE
// ============================================================

// --- Parts (en %) : toujours des nombres entiers, somme = 100, chaque part >= PART_MIN

function partsParDefaut(n, avecBase) {
  if (n === 1) return [100];
  if (n === 2) return avecBase ? [60, 40] : [50, 50];
  return avecBase ? [50, 25, 25] : [34, 33, 33];
}

// Tire des parts au hasard, mais jamais en dessous du minimum
function partsAleatoires(n) {
  const reste = 100 - CONFIG.PART_MIN * n;
  const tirages = [];
  let total = 0;
  for (let i = 0; i < n; i++) {
    const t = Math.random() + 0.15;
    tirages.push(t);
    total += t;
  }
  const parts = tirages.map((t) => CONFIG.PART_MIN + Math.floor((t / total) * reste));
  let somme = 0;
  for (const p of parts) somme += p;
  parts[0] += 100 - somme;                       // on rattrape l'arrondi
  return parts;
}

// Vérifie qu'une liste de parts est valide (utile pour une recette ancienne)
function partsValides(parts) {
  let somme = 0;
  for (const p of parts) {
    if (p < CONFIG.PART_MIN) return false;
    somme += p;
  }
  return somme === 100;
}

// --- État du labo
// base : numéro de la fusion sur laquelle on ajoute (ou null)
// ids  : numéros des traces ajoutées / choisies
function nouveauLabo(ids, base) {
  const n = ids.length + (base !== null ? 1 : 0);
  return {
    phase: 'reglage',                   // 'reglage' → 'fusion' → 'fini'
    base: base,
    ids: ids.slice(),
    poids: partsParDefaut(n, base !== null),
    mode: 'difference',
    valeurs: { force: 85, seuil: 0, pixels: 1, grain: 20 },
    couleur: 'nb',
    inverser: false,
    graine: Math.floor(Math.random() * 1e9),
    parent: base,                       // la fusion dont on est issu (pour la filiation)
    debut: 0,
    resultat: null,                     // canvas du résultat après fusion
    recette: null
  };
}

// Liste des "sources" mélangées : la fusion de base d'abord, puis les traces
function listeSources(L) {
  const liste = [];
  if (L.base !== null) {
    const e = archive.trouver(L.base);
    liste.push({ base: true, id: L.base, etiquette: 'Fusion #' + L.base, nom: 'base', fond: e ? e.vignette : '' });
  }
  for (const id of L.ids) {
    const t = trouverTrace(id);
    liste.push({ base: false, id: id, etiquette: t.etiquette(), nom: t.nom, fond: t.urlNB });
  }
  return liste;
}

function imageDeSource(source, L) {
  if (source.base) return canvasFusion(source.id);
  return imagePour(trouverTrace(source.id), L.couleur);
}

function memesNombres(a, b) {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
  return true;
}

function ouvrirLabo() {
  // On garde les réglages si les traces n'ont pas changé ; sinon on repart de zéro.
  // (Quand on ajoute à une fusion de base, le choix se fait dans le labo lui-même.)
  if (!etat.labo || (etat.labo.base === null && !memesNombres(etat.labo.ids, etat.selection))) {
    const parent = etat.labo ? etat.labo.parent : null;
    etat.labo = nouveauLabo(etat.selection, null);
    etat.labo.parent = parent;
  }
  if (etat.labo.phase !== 'fini') etat.labo.phase = 'reglage';
  dessinerPanneauLabo();
  construireBarre();
  majBandeau();
  majPanneaux();
  reglerSon();
}

function majBandeau() {
  const b = $('bandeau-remix');
  const L = etat.labo;
  if (L.base !== null) {
    b.hidden = false;
    b.textContent = 'Vous ajoutez à la fusion #' + L.base + '. Elle sert de base : choisissez 1 ou 2 traces à lui ajouter.';
  } else if (L.parent !== null) {
    b.hidden = false;
    b.textContent = 'Vous rejouez la recette de la fusion #' + L.parent + '. Changez une valeur, ou « Changer de traces » pour y mêler les vôtres.';
  } else {
    b.hidden = true;
  }
}

function majPanneaux() {
  const L = etat.labo;
  const fini = L.phase === 'fini';
  $('vue-labo').dataset.phase = L.phase;               // le CSS adapte l'affichage à la phase
  $('panneau-labo').hidden = fini;
  $('panneau-resultat').hidden = !fini;
  $('zone-dosage').classList.toggle('verrouille', L.phase !== 'reglage');
  const pret = listeSources(L).length >= 2;
  $('btn-fusionner').disabled = L.phase === 'fusion' || !pret;
  $('btn-retour-selection').textContent = L.base !== null ? 'Quitter l’ajout' : 'Changer de traces';
  let message = '';
  if (L.phase === 'reglage') message = pret ? 'Le résultat reste caché jusqu’à la fusion.' : 'Ajoutez au moins une trace à la fusion de base.';
  if (L.phase === 'fusion') message = 'Fusion en cours…';
  $('etat-scene').textContent = message;
  if (fini) dessinerResume();
}

// Construit le panneau de droite : modes, curseurs, couleurs, (choix des traces à ajouter)
function dessinerPanneauLabo() {
  const L = etat.labo;

  // --- traces à ajouter (seulement avec une fusion de base)
  const groupe = $('groupe-ajout');
  groupe.hidden = L.base === null;
  const zone = $('ajout-traces');
  zone.innerHTML = '';
  if (L.base !== null) {
    for (const t of TOUTES_LES_TRACES) {
      const b = document.createElement('button');
      b.className = L.ids.includes(t.id) ? 'choisie' : '';
      b.title = t.etiquette() + ' ' + t.nom;
      b.innerHTML = '<img alt="" src="' + t.urlNB + '"><span>' + t.etiquette() + '</span>';
      b.addEventListener('click', () => basculerAjout(t.id));
      zone.appendChild(b);
    }
  }

  // --- modes
  const modes = $('modes');
  modes.innerHTML = '';
  for (const cle of Object.keys(MODES)) {
    const b = document.createElement('button');
    b.className = 'puce' + (L.mode === cle ? ' actif' : '');
    b.textContent = MODES[cle].nom;
    b.addEventListener('click', () => { L.mode = cle; dessinerPanneauLabo(); });
    modes.appendChild(b);
  }
  $('aide-mode').textContent = MODES[L.mode].aide;

  // --- couleurs
  const couleurs = $('couleurs');
  couleurs.innerHTML = '';
  for (const cle of Object.keys(COULEURS)) {
    const b = document.createElement('button');
    b.className = 'puce' + (L.couleur === cle ? ' actif' : '');
    b.textContent = COULEURS[cle];
    b.addEventListener('click', () => { L.couleur = cle; dessinerPanneauLabo(); });
    couleurs.appendChild(b);
  }

  // --- curseurs simples
  for (const nom of ['force', 'seuil', 'pixels', 'grain']) {
    $('c-' + nom).value = L.valeurs[nom];
  }
  majSorties();
  $('btn-inverser').classList.toggle('actif', L.inverser);
  $('btn-son').textContent = 'Son : ' + (son.actif ? 'on' : 'off');
  $('btn-son').classList.toggle('actif', son.actif);
}

// Ajouter / retirer une trace dans une fusion de base (2 traces maximum en plus de la base)
function basculerAjout(id) {
  const L = etat.labo;
  const position = L.ids.indexOf(id);
  if (position >= 0) {
    L.ids.splice(position, 1);
  } else if (L.ids.length < CONFIG.MAX_TRACES - 1) {
    L.ids.push(id);
  } else {
    afficherToast('2 traces maximum en plus de la base.');
    return;
  }
  L.poids = partsParDefaut(L.ids.length + 1, true);     // le nombre d'éléments a changé : on repart de parts égales
  dessinerPanneauLabo();
  construireBarre();
  majPanneaux();
  reglerSon();
}

function majSorties() {
  const v = etat.labo.valeurs;
  $('o-force').textContent = v.force;
  $('o-seuil').textContent = v.seuil === 0 ? 'off' : v.seuil;
  $('o-pixels').textContent = v.pixels;
  $('o-grain').textContent = v.grain;
}

// ---------- La barre de dosage ----------------------------------
// Chaque élément remplit une part de la barre avec sa photo.
// Les séparateurs se glissent à la souris (ou aux flèches du clavier).

function construireBarre() {
  const L = etat.labo;
  const barre = $('barre-dosage');
  barre.innerHTML = '';
  const sources = listeSources(L);

  sources.forEach((s, k) => {
    const seg = document.createElement('div');
    seg.className = 'seg' + (s.base ? ' base' : '');
    seg.style.backgroundImage = 'url(' + s.fond + ')';
    seg.innerHTML = '<span class="pastille"></span><span class="grand"></span>';
    barre.appendChild(seg);
  });

  // un séparateur entre chaque paire de segments voisins
  for (let k = 0; k < sources.length - 1; k++) {
    const p = document.createElement('div');
    p.className = 'poignee';
    p.tabIndex = 0;
    p.setAttribute('role', 'slider');
    p.setAttribute('aria-label', 'Séparateur entre ' + sources[k].etiquette + ' et ' + sources[k + 1].etiquette);
    p.innerHTML = '<span>‹›</span>';
    brancherPoignee(p, k);
    barre.appendChild(p);
  }
  majBarre();
}

// Met à jour les largeurs et les textes (sans reconstruire : on garde la poignée saisie)
function majBarre() {
  const L = etat.labo;
  const sources = listeSources(L);
  const segs = $$('#barre-dosage .seg');
  const poignees = $$('#barre-dosage .poignee');
  let cumul = 0;
  sources.forEach((s, k) => {
    const part = L.poids[k];
    segs[k].style.width = part + '%';
    segs[k].querySelector('.pastille').textContent = part >= 18 ? s.etiquette + ' ' + s.nom : s.etiquette;
    segs[k].querySelector('.grand').innerHTML = part + '<small>%</small>';
    cumul += part;
    if (poignees[k]) {
      poignees[k].style.left = cumul + '%';
      poignees[k].setAttribute('aria-valuenow', cumul);
    }
  });
  majReleves();
}

// Tableau de relevés sous la barre : ce que "mesure" le labo pour chaque élément (et qui règle le son)
function majReleves() {
  const L = etat.labo;
  let html = '<div class="rel tete"><span>élém.</span><span>nom</span><span>lum.</span><span>contr.</span><span>rug.</span><span>part</span></div>';
  listeSources(L).forEach((s, k) => {
    const st = s.base ? statsFusion(s.id) : trouverTrace(s.id).stats;
    html += '<div class="rel"><span>' + echapper(s.etiquette) + '</span><span>' + echapper(s.nom) + '</span><span>' + st.luminosite.toFixed(2) +
      '</span><span>' + st.contraste.toFixed(2) + '</span><span>' + st.rugosite.toFixed(2) + '</span><span>' + L.poids[k] + ' %</span></div>';
  });
  $('releves').innerHTML = html;
}

// Règle graduée sous la barre : 0, 10, 20 ... 100
function dessinerRegle() {
  const regle = $('regle');
  regle.innerHTML = '';
  for (let v = 0; v <= 100; v += 10) {
    const m = document.createElement('span');
    m.style.left = v + '%';
    m.textContent = v;
    regle.appendChild(m);
  }
}

// Déplace la frontière k (entre l'élément k et l'élément k+1) à la position "cible" (en %)
function deplacerFrontiere(k, cible) {
  const L = etat.labo;
  const n = L.poids.length;
  let avant = 0;                                  // total des parts avant la frontière précédente
  for (let i = 0; i < k; i++) avant += L.poids[i];
  let apres = 100;                                // position de la frontière suivante (ou 100)
  if (k + 2 < n) {
    apres = avant + L.poids[k] + L.poids[k + 1];
  }
  const min = avant + CONFIG.PART_MIN;
  const max = apres - CONFIG.PART_MIN;
  const nouvelle = limiter(Math.round(cible), min, max);
  L.poids[k] = nouvelle - avant;
  L.poids[k + 1] = apres - nouvelle;
  majBarre();
  reglerSon();
}

function brancherPoignee(poignee, k) {
  let saisie = false;
  poignee.addEventListener('pointerdown', (e) => {
    saisie = true;
    poignee.setPointerCapture(e.pointerId);
    poignee.focus();                                // pour pouvoir ensuite utiliser les flèches du clavier
    e.preventDefault();
  });
  poignee.addEventListener('pointermove', (e) => {
    if (!saisie) return;
    const r = $('barre-dosage').getBoundingClientRect();
    deplacerFrontiere(k, ((e.clientX - r.left) / r.width) * 100);
  });
  const lacher = () => { saisie = false; };
  poignee.addEventListener('pointerup', lacher);
  poignee.addEventListener('pointercancel', lacher);
  poignee.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    let position = 0;
    for (let i = 0; i <= k; i++) position += etat.labo.poids[i];
    const pas = e.shiftKey ? 5 : 1;
    deplacerFrontiere(k, position + (e.key === 'ArrowRight' ? pas : -pas));
    e.preventDefault();
  });
}

// ---------- Son ----------------------------------------------------
// Statistiques d'une fusion de l'archive : moyenne de celles de ses ingrédients
function statsFusion(id) {
  const e = archive.trouver(id);
  const liste = [];
  if (e) {
    for (const t of e.recette.traces) liste.push(trouverTrace(t).stats);
    if (e.recette.base) liste.push(statsFusion(e.recette.base));
  }
  if (liste.length === 0) return { luminosite: 0.5, contraste: 0.5, rugosite: 0.5 };
  const m = { luminosite: 0, contraste: 0, rugosite: 0 };
  for (const s of liste) {
    m.luminosite += s.luminosite / liste.length;
    m.contraste += s.contraste / liste.length;
    m.rugosite += s.rugosite / liste.length;
  }
  return m;
}

// Le son dépend de la moyenne (pondérée par le dosage) des statistiques des éléments
function reglerSon() {
  if (!etat.labo || !son.ctx) return;
  const L = etat.labo;
  const parts = normaliser(L.poids);
  let lum = 0, con = 0;
  listeSources(L).forEach((s, k) => {
    const st = s.base ? statsFusion(s.id) : trouverTrace(s.id).stats;
    lum += st.luminosite * parts[k];
    con += st.contraste * parts[k];
  });
  son.regler(limiter(lum * 1.4, 0, 1), con, L.valeurs.grain / 100, L.valeurs.force / 100);
}

function lireRecetteLabo() {
  const L = etat.labo;
  return new Recette({
    base: L.base,
    traces: L.ids.slice(),
    poids: L.poids.slice(),
    mode: L.mode,
    valeurs: Object.assign({}, L.valeurs),
    couleur: L.couleur,
    inverser: L.inverser,
    graine: L.graine
  });
}

// Bouton "Fusionner"
function lancerFusion() {
  const L = etat.labo;
  if (L.phase === 'fusion' || listeSources(L).length < 2) return;
  carnet.noter('fusion', { trio: listeSources(L).length === 3, remix: L.parent !== null || L.base !== null });
  son.demarrer();
  reglerSon();
  L.recette = lireRecetteLabo();
  L.resultat = rendreCanvas(L.recette, CONFIG.TAILLE_TRAVAIL);   // calculé tout de suite, caché jusqu'à la fin
  L.phase = 'fusion';
  L.debut = performance.now();
  son.balayage(CONFIG.DUREE_FUSION);
  majPanneaux();
}

function aleatoire() {
  const L = etat.labo;
  L.poids = partsAleatoires(L.poids.length);
  const cles = Object.keys(MODES);
  L.mode = cles[Math.floor(Math.random() * cles.length)];
  L.valeurs = {
    force: 30 + Math.floor(Math.random() * 70),
    seuil: Math.random() < 0.4 ? 30 + Math.floor(Math.random() * 40) : 0,
    pixels: Math.random() < 0.3 ? 2 + Math.floor(Math.random() * 12) : 1,
    grain: Math.floor(Math.random() * 60)
  };
  L.graine = Math.floor(Math.random() * 1e9);
  dessinerPanneauLabo();
  majBarre();
  reglerSon();
}

function dessinerResume() {
  const L = etat.labo;
  const r = L.recette;
  const parts = normaliser(r.poids).map((p) => Math.round(p * 100));
  let html = '<div class="ligne-info"><span>Éléments</span><span class="mono">' + r.texte() + '</span></div>';
  html += '<div class="ligne-info"><span>Dosage</span><span class="mono">' + parts.join(' / ') + ' %</span></div>';
  html += '<div class="ligne-info"><span>Mode</span><span>' + MODES[r.mode].nom + '</span></div>';
  html += '<div class="ligne-info"><span>Force / Seuil</span><span class="mono">' + r.valeurs.force + ' / ' + (r.valeurs.seuil || 'off') + '</span></div>';
  html += '<div class="ligne-info"><span>Pixels / Grain</span><span class="mono">' + r.valeurs.pixels + ' / ' + r.valeurs.grain + '</span></div>';
  html += '<div class="ligne-info"><span>Couleur</span><span>' + COULEURS[r.couleur] + (r.inverser ? ', inversée' : '') + '</span></div>';
  if (L.parent !== null) html += '<div class="ligne-info"><span>Issue de</span><span class="mono">fusion #' + L.parent + '</span></div>';
  $('resume-recette').innerHTML = html;
}

// Téléchargement en grande taille (la recette est rejouée en 1200 px)
function telechargerPNG(recette) {
  afficherToast('Préparation du PNG…');
  setTimeout(() => {
    const grand = rendreCanvas(recette, CONFIG.TAILLE_EXPORT);
    grand.toBlob((blob) => {
      const lien = document.createElement('a');
      lien.href = URL.createObjectURL(blob);
      lien.download = 'trace_' + (recette.base ? 'f' + recette.base + '-' : '') + recette.traces.join('-') + '_' + recette.mode + '.png';
      lien.click();
      setTimeout(() => URL.revokeObjectURL(lien.href), 2000);
    }, 'image/png');
  }, 30);
}

async function archiverFusion() {
  const L = etat.labo;
  const vignette = fabriquerVignette(L.resultat, 240);
  const auteur = (etat.chercheur && etat.chercheur.nom) ? etat.chercheur.nom : 'Anonyme';
  const entree = await archive.ajouter(L.recette, $('titre-fusion').value.trim(), L.parent, vignette, false, 0, auteur);
  etat.surligner = entree.id;
  carnet.noter('archive');
  // Après l'archivage, on repart d'un labo propre
  etat.labo = null;
  $('titre-fusion').value = '';
  afficherVue('archive');
  afficherToast('Fusion #' + entree.id + ' ajoutée au mur commun.');
  majBadgeChercheur();
  montrerTampons();
}

// ---------- dessin de la scène (canvas) ----------------------
const scene = $('scene');
const ctxScene = scene.getContext('2d');
const petitCanvas = document.createElement('canvas');     // sert à pixelliser le résultat pendant l'animation

function facile(t) {           // mouvement doux (accélère puis ralentit)
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

function imagePour(trace, couleur) {
  return couleur === 'original' ? trace.imgCouleur : trace.imgNB;
}

// En phase de réglage, la "scène" est la barre de dosage (HTML) : le canvas est caché.
// Le canvas ne sert que pour l'animation de fusion et le résultat.
function dessinerScene(maintenant) {
  const L = etat.labo;
  const W = scene.width, H = scene.height;
  const c = ctxScene;
  c.globalCompositeOperation = 'source-over';
  c.globalAlpha = 1;
  c.imageSmoothingEnabled = true;
  c.clearRect(0, 0, W, H);                               // fond transparent : le papier millimétré reste visible
  if (!L || L.phase === 'reglage') return;
  const sources = listeSources(L);
  const parts = normaliser(L.poids);
  const S = 640;
  const cx = (W - S) / 2, cy = (H - S) / 2;

  // ----- phase 3 : résultat affiché
  if (L.phase === 'fini') {
    c.drawImage(L.resultat, cx, cy, S, S);
    c.lineWidth = 1;
    c.strokeStyle = ENCRE_UI;
    c.strokeRect(cx + 0.5, cy + 0.5, S - 1, S - 1);
    return;
  }

  // ----- phase 2 : animation de fusion, volontairement simple (2 temps)
  //   temps 1 : les images apparaissent au centre et se fondent selon leur part
  //   temps 2 : le résultat apparaît en gros pixels, qui s'affinent jusqu'à l'image finale
  const p = Math.min(1, (maintenant - L.debut) / CONFIG.DUREE_FUSION);

  // le mélange pondéré : chaque image est posée avec la part qui lui revient du total déjà posé
  const dessinerMelange = (alpha, taille) => {
    let dejaPose = 0;
    sources.forEach((s, k) => {
      dejaPose += parts[k];
      c.globalAlpha = alpha * (k === 0 ? 1 : parts[k] / dejaPose);
      c.drawImage(imageDeSource(s, L), (W - taille) / 2, (H - taille) / 2, taille, taille);
    });
    c.globalAlpha = 1;
  };

  if (p < 0.4) {
    const q = facile(p / 0.4);
    dessinerMelange(q, melanger(S * 0.8, S, q));
  } else {
    const u = (p - 0.4) / 0.6;                        // 0 → 1 pendant le deuxième temps
    const fondu = Math.min(1, u * 4);                 // le mélange s'efface vite derrière la mosaïque
    if (fondu < 1) dessinerMelange(1 - fondu, S);
    const n = Math.max(4, Math.round(6 * Math.pow(100, u)));   // 6 → 600 blocs de large
    petitCanvas.width = n;
    petitCanvas.height = n;
    petitCanvas.getContext('2d').drawImage(L.resultat, 0, 0, n, n);
    c.imageSmoothingEnabled = false;                  // on veut voir les gros pixels
    c.globalAlpha = fondu;
    c.drawImage(petitCanvas, cx, cy, S, S);
    c.globalAlpha = 1;
    c.imageSmoothingEnabled = true;
  }

  // barre de progression
  c.fillStyle = '#999B9C';
  c.fillRect(W / 2 - 140, H - 10, 280, 3);
  c.fillStyle = ENCRE_UI;
  c.fillRect(W / 2 - 140, H - 10, 280 * p, 3);

  if (p >= 1) {
    L.phase = 'fini';
    majPanneaux();
    montrerTampons();                                  // les tampons gagnés claquent quand le résultat apparaît
  }
}

// Boucle d'animation : tourne en continu, ne dessine que dans le labo
function boucle(maintenant) {
  if (etat.vue === 'labo') {
    dessinerScene(maintenant);
    dessinerNiveaux();
  }
  requestAnimationFrame(boucle);
}

function dessinerNiveaux() {
  const zone = $('niveaux');
  if (zone.children.length === 0) {
    for (let i = 0; i < 9; i++) zone.appendChild(document.createElement('i'));
  }
  const valeurs = son.niveaux(9);
  for (let i = 0; i < 9; i++) zone.children[i].style.height = Math.round(3 + valeurs[i] * 19) + 'px';
}

// ============================================================
//  ⑤ ARCHIVE et ⑥ DÉTAIL
// ============================================================
function dessinerArchive() {
  const grille = $('grille-archive');
  const liste = archive.liste.slice();
  if (etat.tri === 'remixees') {
    liste.sort((a, b) => b.remix - a.remix || b.creeLe - a.creeLe);
  } else {
    liste.sort((a, b) => b.creeLe - a.creeLe);
  }
  grille.innerHTML = '';
  for (const e of liste) {
    const b = document.createElement('button');
    b.className = 'tuile' + (e.id === etat.surligner ? ' nouveau' : '');
    const copie = archive.evaporee(e) ? '<span class="badge">copie</span>' : '';
    const remix = e.remix > 0 ? '<span class="remix">↻ ' + e.remix + '</span>' : '';
    const nomAuteur = echapper(e.auteur || 'Anonyme');
    b.innerHTML = '<img alt="" src="' + e.vignette + '" style="opacity:' + archive.opacite(e).toFixed(2) + '">' +
      '<span class="num">#' + e.id + '</span>' + remix + copie +
      '<span class="leg"><span class="auteur-tag">par ' + nomAuteur + '</span><span class="age">' + texteLegende(e) + '</span></span>';
    b.addEventListener('mouseenter', () => {
      $('recette-survol').textContent = 'recette : ' + new Recette(e.recette).texte() + ' · ' + MODES[e.recette.mode].nom +
        ' · ' + texteAge(archive.age(e));
    });
    b.addEventListener('click', () => ouvrirDetail(e.id));
    grille.appendChild(b);
  }
  $('compte-archive').textContent = '· ' + liste.length + ' fusions' + (partage.actif() ? ' · ' + partage.etat : '');
}

// Légende d'une tuile : l'âge de la fusion
function texteLegende(e) {
  return texteAge(archive.age(e));
}

function ouvrirDetail(id) {
  const e = archive.trouver(id);
  if (!e) return;
  etat.detail = id;
  carnet.noter('visite', id);                       // ouvrir une fusion du mur compte pour le carnet
  majBadgeChercheur();
  montrerTampons();
  const recette = new Recette(e.recette);

  // On REJOUE la recette : l'image est recalculée, même si la vignette s'est "évaporée"
  const cible = $('canvas-detail');
  cible.getContext('2d').drawImage(canvasFusion(id), 0, 0);
  $('badge-copie').hidden = !archive.evaporee(e);

  $('titre-detail').textContent = 'Fusion #' + e.id + (e.titre ? ' — ' + e.titre : '');
  const miniatures = $('traces-detail');
  miniatures.innerHTML = '';
  if (recette.base) {                                 // la fusion de base d'abord, cerclée de bleu
    const be = archive.trouver(recette.base);
    const img = document.createElement('img');
    img.className = 'base';
    img.src = be ? be.vignette : '';
    img.alt = 'fusion de base';
    img.title = 'Fusion de base #' + recette.base;
    miniatures.appendChild(img);
    const s = document.createElement('span');
    s.className = 'muet mono';
    s.textContent = 'fusion #' + recette.base;
    miniatures.appendChild(s);
  }
  recette.traces.forEach((tid) => {
    const t = trouverTrace(tid);
    const img = document.createElement('img');
    img.src = t.urlNB;
    img.alt = t.nom;
    img.title = t.etiquette() + ' ' + t.nom;
    miniatures.appendChild(img);
    const s = document.createElement('span');
    s.className = 'muet mono';
    s.textContent = t.etiquette();
    miniatures.appendChild(s);
  });

  const parts = normaliser(recette.poids).map((p) => Math.round(p * 100));
  const lignes = [
    ['Chercheur', e.auteur || 'Anonyme'],
    ['Mode', MODES[recette.mode].nom],
    ['Dosage', parts.join(' / ') + ' %'],
    ['Force / Seuil', recette.valeurs.force + ' / ' + (recette.valeurs.seuil || 'off')],
    ['Pixels / Grain', recette.valeurs.pixels + ' / ' + recette.valeurs.grain],
    ['Couleur', COULEURS[recette.couleur] + (recette.inverser ? ', inversée' : '')],
    ['Créée', texteAge(archive.age(e)) + (e.demo ? ' (démo)' : '')],
    ['Reprise', e.remix + ' fois · opacité ' + Math.round(archive.opacite(e) * 100) + ' %']
  ];
  $('lignes-detail').innerHTML = lignes.map((l) =>
    '<div class="ligne-info"><span>' + l[0] + '</span><span>' + echapper(l[1]) + '</span></div>').join('');

  const chaine = archive.filiation(e).concat([e.id]);
  const fil = $('filiation-detail');
  fil.innerHTML = '';
  chaine.forEach((n, i) => {
    if (i > 0) fil.appendChild(document.createTextNode('→'));
    const p = document.createElement('span');
    p.className = 'puce' + (n === e.id ? ' actif' : '');
    p.textContent = '#' + n;
    fil.appendChild(p);
  });
  if (chaine.length === 1) {
    const rien = document.createElement('span');
    rien.className = 'muet';
    rien.textContent = 'fusion d’origine (pas de parent)';
    fil.appendChild(rien);
  }
  $('modale').hidden = false;
}

function fermerDetail() {
  $('modale').hidden = true;
  etat.detail = null;
}

// "Ajouter une trace à cette fusion" : la fusion choisie devient la BASE d'une nouvelle fusion.
// Le labo s'ouvre avec elle à gauche ; l'utilisateur choisit 1 ou 2 traces à lui ajouter.
function ajouterAFusion() {
  const e = archive.trouver(etat.detail);
  if (!e) return;
  etat.labo = nouveauLabo([], e.id);
  etat.labo.mode = e.recette.mode;                    // on continue dans le même esprit
  etat.labo.couleur = e.recette.couleur;
  fermerDetail();
  afficherVue('labo');
}

// "Rejouer la recette" : mêmes traces, mêmes valeurs, pour les retoucher
function rejouerRecette() {
  const e = archive.trouver(etat.detail);
  if (!e) return;
  const r = e.recette;
  etat.selection = r.traces.slice();
  etat.labo = nouveauLabo(r.traces, r.base || null);
  if (partsValides(r.poids)) etat.labo.poids = r.poids.slice();
  etat.labo.mode = r.mode;
  etat.labo.valeurs = Object.assign({}, r.valeurs);
  etat.labo.couleur = r.couleur;
  etat.labo.inverser = r.inverser;
  etat.labo.graine = r.graine;
  etat.labo.parent = e.id;
  fermerDetail();
  dessinerPlateau();
  dessinerGrilleTraces();
  afficherVue('labo');
}

// ============================================================
//  BRANCHEMENT DES BOUTONS
// ============================================================
function construireInterface() {
  dessinerRegle();
  // carte de chercheur
  $('btn-badge-chercheur').addEventListener('click', ouvrirCarteChercheur);
  $('input-chercheur').addEventListener('input', majCarte);
  $('form-chercheur').addEventListener('submit', (ev) => {
    ev.preventDefault();
    const val = $('input-chercheur').value.trim();
    if (!val) return;
    sauverChercheur(val);
    fermerCarteChercheur();
    afficherToast('Bienvenue au laboratoire, ' + val + '.');
  });
  $('btn-anonyme').addEventListener('click', () => {
    sauverChercheur('Anonyme');
    fermerCarteChercheur();
  });

  // la molette fait défiler la collection horizontalement
  $('grille-traces').addEventListener('wheel', (ev) => {
    if (Math.abs(ev.deltaY) > Math.abs(ev.deltaX)) { ev.currentTarget.scrollLeft += ev.deltaY; ev.preventDefault(); }
  }, { passive: false });
  $('defile-traces').addEventListener('click', (ev) => {
    if (!ev.target.closest('.tuile') && etat.traceOuverte !== null) fermerTrace();
  });
  for (const b of $$('.nav nav button')) {
    b.addEventListener('click', () => afficherVue(b.dataset.vue));
  }
  $('btn-lancer').addEventListener('click', () => {
    if (etat.labo && etat.labo.base !== null) etat.labo = null;     // on a choisi de nouvelles traces : on quitte l'ajout
    afficherVue('labo');
  });

  // curseurs simples du labo
  for (const nom of ['force', 'seuil', 'pixels', 'grain']) {
    $('c-' + nom).addEventListener('input', (ev) => {
      etat.labo.valeurs[nom] = +ev.target.value;
      majSorties();
      reglerSon();
    });
  }
  $('btn-inverser').addEventListener('click', () => {
    etat.labo.inverser = !etat.labo.inverser;
    $('btn-inverser').classList.toggle('actif', etat.labo.inverser);
  });
  $('btn-son').addEventListener('click', () => {
    son.demarrer();
    son.activer(!son.actif);
    reglerSon();
    $('btn-son').textContent = 'Son : ' + (son.actif ? 'on' : 'off');
    $('btn-son').classList.toggle('actif', son.actif);
  });
  $('btn-fusionner').addEventListener('click', lancerFusion);
  $('btn-alea').addEventListener('click', aleatoire);
  $('btn-retour-selection').addEventListener('click', () => {
    if (etat.labo && etat.labo.base !== null) {      // quitter l'ajout : on repart de la collection
      etat.labo = null;
      etat.selection = [];
      dessinerPlateau();
      dessinerGrilleTraces();
    }
    afficherVue('collection');
  });

  // résultat
  $('btn-archiver').addEventListener('click', archiverFusion);
  $('btn-png').addEventListener('click', () => telechargerPNG(etat.labo.recette));
  $('btn-retour-labo').addEventListener('click', () => {
    etat.labo.phase = 'reglage';
    majPanneaux();
    reglerSon();
  });

  // archive
  for (const b of $$('[data-tri]')) {
    b.addEventListener('click', () => {
      etat.tri = b.dataset.tri;
      for (const autre of $$('[data-tri]')) autre.classList.toggle('actif', autre === b);
      dessinerArchive();
    });
  }
  const choix = $('choix-vie');
  for (const o of CHOIX_VIE) {
    const opt = document.createElement('option');
    opt.value = o.minutes;
    opt.textContent = o.texte;
    if (o.minutes === archive.vieMinutes) opt.selected = true;
    choix.appendChild(opt);
  }
  choix.addEventListener('change', () => {
    archive.changerVie(parseInt(choix.value, 10));
    dessinerArchive();
  });

  // détail
  $('btn-fermer').addEventListener('click', fermerDetail);
  $('modale').addEventListener('click', (ev) => { if (ev.target === $('modale')) fermerDetail(); });
  document.addEventListener('keydown', (ev) => {
    if (ev.key !== 'Escape') return;
    fermerDetail();
    if (!$('modale-chercheur').hidden) {                // Échap ferme aussi la carte : on entre en anonyme
      if (!etat.chercheur || !etat.chercheur.nom) sauverChercheur('Anonyme');
      fermerCarteChercheur();
    }
  });
  $('btn-ajouter').addEventListener('click', ajouterAFusion);
  $('btn-reprendre').addEventListener('click', rejouerRecette);
  $('btn-png-detail').addEventListener('click', () => {
    const e = archive.trouver(etat.detail);
    if (e) telechargerPNG(new Recette(e.recette));
  });
}

demarrer();
