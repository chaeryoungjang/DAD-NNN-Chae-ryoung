// ============================================================
//  partage.js : le lien avec la base de données en ligne (Supabase)
//  Si URL et CLE sont vides, le site marche seul, en local (localStorage).
//  Pour le mur partagé : voir README, section "Mur partagé".
// ============================================================

const PARTAGE = {
  URL: '',    // ex. 'https://xxxx.supabase.co'
  CLE: ''     // la clé "anon public" du projet Supabase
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
        'Authorization': 'Bearer ' + PARTAGE.CLE,
        'Content-Type': 'application/json'
      }, entetes || {}),
      body: corps ? JSON.stringify(corps) : undefined
    });
    if (!reponse.ok) throw new Error('Base : erreur ' + reponse.status);
    const texte = await reponse.text();
    return texte ? JSON.parse(texte) : null;
  }
};
