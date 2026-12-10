// ============================================================
//  partage.js : le lien avec la base de données en ligne (Supabase)
//  Si URL et CLE sont vides, le site marche seul, en local (localStorage).
//  Pour le mur partagé : voir README, section "Mur partagé".
// ============================================================

const PARTAGE = {
  URL: 'https://salluqfcwydpqvaptgpp.supabase.co',
  CLE: 'sb_publishable_FFrY2hYaI7vLQ8fu871_ZA_-FNcJILP'
};

const partage = {
  etat: 'local',          // 'local' (pas de base), 'en ligne' ou 'hors ligne'

  actif() { return !!(PARTAGE.URL && PARTAGE.CLE); },

  // Envoie une requête à la base. Renvoie la réponse (JSON) ou lève une erreur.
  async requete(methode, chemin, corps, entetes) {
    const reponse = await fetch(PARTAGE.URL + '/rest/v1/' + chemin, {
      method: methode,
      headers: Object.assign({
        'apikey': PARTAGE.CLE,
        ...(PARTAGE.CLE.startsWith('eyJ') ? { 'Authorization': 'Bearer ' + PARTAGE.CLE } : {}),
        'Content-Type': 'application/json'
      }, entetes || {}),
      body: corps ? JSON.stringify(corps) : undefined
    });
    if (!reponse.ok) throw new Error('Base : erreur ' + reponse.status);
    const texte = await reponse.text();
    return texte ? JSON.parse(texte) : null;
  }
};
