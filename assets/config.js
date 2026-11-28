/*
  EN NUANCES : LE SEUL FICHIER DE RÉGLAGES DU SITE
  ------------------------------------------------
  Tout ce qui relie le site aux services extérieurs est ici, et seulement ici.
  Règle simple : un champ vide ("") = le bouton ou le formulaire correspondant
  reste caché ou affiche « bientôt ». Le site ne montre jamais de bouton mort.

  Pour modifier : remplir le champ entre les guillemets, enregistrer,
  puis redéposer le dossier sur Cloudflare Pages.
*/
window.EN_NUANCES = {

  /* ---------- Contact ---------- */
  contact: {
    email: "contact@en-nuances.fr"        // boîte MXPLAN offerte par OVH avec le domaine
  },

  /* ---------- Kit (newsletter et calendrier) ----------
     Où trouver le numéro : Kit > Grow > Landing Pages & Forms > ton formulaire
     > Publish > HTML. Dans le code, l'adresse ressemble à
     https://app.kit.com/forms/1234567/subscriptions : le numéro est 1234567. */
  kit: {
    formulaireLettre: "10250206",       // formulaire « La lettre En nuances »
    formulaireCalendrier: "10250201",   // formulaire « 24 petits pas » (son e-mail donne le lien secret)
    domaine: "https://app.kit.com"
  },

  /* ---------- Vente (laisser vide tant que la boutique n'est pas ouverte) ----------
     Chaque produit peut avoir un ou plusieurs moyens de paiement.
     - payhip : lien de la fiche Payhip (livres et guides numériques, TVA européenne gérée)
     - stripe : lien de paiement Stripe (Payment Link, commence par https://buy.stripe.com/)
     - paypal : lien PayPal (bouton « Acheter maintenant » ou paypal.me)
     - impression : lien de la boutique d'impression à la demande (mugs, vêtements)
  */
  boutiqueOuverte: false,
  produits: [
    /* Exemple (à copier quand un produit est prêt) :
    {
      id: "guide-se-dire-les-choses",
      titre: "Se dire les choses, le guide",
      type: "Livre numérique (PDF et EPUB)",
      prix: "9 €",
      description: "Un guide pour …",
      image: "assets/produits/guide.webp",
      vendeur: "Catherine Pacheco",
      payhip: "", stripe: "", paypal: "", impression: ""
    },
    */
  ],

  /* ---------- Parlons mieux (podcast de Catherine) ---------- */
  podcast: {
    spotify: "https://open.spotify.com/show/2wLtcuTfuzNPicCgAHBLix",
    applePodcasts: "https://podcasts.apple.com/fr/podcast/parlons-mieux/id1896918482",
    deezer: "",
    youtube: "https://www.youtube.com/@parlonsmieuxpodcast",
    rss: "https://feeds.acast.com/public/shows/parlons-plus-et-parlons-mieux"
  },

  /* ---------- Réseaux ---------- */
  reseaux: {
    instagramParlonsMieux: "https://www.instagram.com/parlonsmieuxpodcast/",
    payhipParlonsMieux: "https://payhip.com/ParlonsMieux",
    instagramOnSeDitTout: "",
    tiktok: "",
    youtube: ""
  },

  /* ---------- Calendrier ---------- */
  calendrier: {
    annee: 2026,
    ouverture: "2026-12-01",
    adresseSecrete: "24-petits-pas-b_grIzG_ibFOJcvs.html"   // à coller dans Kit : « After confirming redirect to »
  }
};
