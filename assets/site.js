/* EN NUANCES · comportements communs (version 9, 27 novembre 2026)
   Aucun cookie, aucun traceur. Seul le choix du thème est gardé dans le navigateur. */
(function(){
  "use strict";
  var C = window.EN_NUANCES || {};
  var racine = document.documentElement;

  /* ---------- Thème clair / sombre ---------- */
  var bouton = document.querySelector("[data-theme-bouton]");
  function appliquer(t){
    racine.setAttribute("data-theme", t);
    if(bouton){
      bouton.setAttribute("aria-pressed", t === "dark" ? "true" : "false");
      bouton.setAttribute("aria-label", t === "dark" ? "Passer en mode clair" : "Passer en mode sombre");
    }
    document.querySelectorAll('meta[name="theme-color"]').forEach(function(meta){ meta.setAttribute("content", t === "dark" ? "#0D1238" : "#FBF3D5"); });
    /* Safari (Mac en clair + site en sombre) ne recalcule pas toujours les couleurs : on les écrit directement sur la page. */
    var cs = document.querySelector('meta[name="color-scheme"]'); if(cs) cs.setAttribute("content", t);
    var v = t === "dark" ? {"--fond":"#0D1238","--fond-2":"#151C52","--fond-3":"#1E2766","--texte":"#FFFFFF"} : {"--fond":"#FBF3D5","--fond-2":"#FFFDF4","--fond-3":"#F3E7BF","--texte":"#000000"};
    for(var k in v) racine.style.setProperty(k, v[k]);
    racine.style.colorScheme = t;
    racine.style.backgroundColor = v["--fond"];
    if(document.body){ document.body.style.backgroundColor = v["--fond"]; document.body.style.color = v["--texte"]; }
  }
  var clairSeul = racine.getAttribute("data-clair-seul") === "oui";
  appliquer(clairSeul ? "light" : (racine.getAttribute("data-theme") || "light"));
  if(bouton && !clairSeul) bouton.addEventListener("click", function(){
    var t = racine.getAttribute("data-theme") === "dark" ? "light" : "dark";
    appliquer(t);
    try{ localStorage.setItem("en-nuances-theme", t); }catch(e){}
  });

  /* ---------- Menu sur téléphone ---------- */
  var menu = document.querySelector("[data-menu-bouton]"), nav = document.getElementById("navigation");
  if(menu && nav){
    menu.addEventListener("click", function(){
      var o = nav.classList.toggle("ouvert");
      menu.setAttribute("aria-expanded", o ? "true" : "false");
    });
    document.addEventListener("keydown", function(e){
      if(e.key === "Escape" && nav.classList.contains("ouvert")){ nav.classList.remove("ouvert"); menu.setAttribute("aria-expanded","false"); menu.focus(); }
    });
  }

  /* ---------- Adresse de contact (écrite par le script, moins de pourriels) ---------- */
  document.querySelectorAll("[data-email]").forEach(function(a){
    var m = (C.contact && C.contact.email) || "";
    if(!m) return;
    a.href = "mailto:" + m;
    if(!a.textContent.trim()) a.textContent = m;
  });

  /* ---------- Formulaires Kit ----------
     Le formulaire est envoyé directement à Kit (pas de serveur à nous).
     Kit enregistre l'adresse, envoie l'e-mail de confirmation, puis la personne
     clique et arrive sur la page choisie dans Kit. */
  document.querySelectorAll("form[data-kit]").forEach(function(f){
    var cle = f.getAttribute("data-kit");
    var id = C.kit && C.kit[cle];
    var msg = f.querySelector(".message-formulaire");
    var envoyer = f.querySelector('[type="submit"]');
    if(!id){
      if(envoyer){ envoyer.setAttribute("aria-disabled","true"); }
      if(msg){ msg.textContent = "Les inscriptions ouvrent très bientôt."; }
      f.addEventListener("submit", function(e){ e.preventDefault(); });
      return;
    }
    f.action = (C.kit.domaine || "https://app.kit.com") + "/forms/" + encodeURIComponent(id) + "/subscriptions";
    f.method = "post";
    f.addEventListener("submit", function(e){
      if(f.querySelector(".pot-de-miel input") && f.querySelector(".pot-de-miel input").value){ e.preventDefault(); return; }
      var mail = f.querySelector('input[type="email"]');
      if(mail && !mail.checkValidity()){
        e.preventDefault();
        if(msg){ msg.setAttribute("data-etat","erreur"); msg.textContent = "Cette adresse e-mail semble incomplète : vérifie-la, avec le @ et le point."; }
        mail.focus(); return;
      }
      var accord = f.querySelector('input[name="accord"]');
      if(accord && !accord.checked){
        e.preventDefault();
        if(msg){ msg.setAttribute("data-etat","erreur"); msg.textContent = "Coche la case d'accord pour recevoir l'e-mail."; }
        accord.focus(); return;
      }
      if(accord) accord.disabled = true; // la case n'est pas envoyée à Kit
      if(msg){ msg.removeAttribute("data-etat"); msg.textContent = "Envoi en cours…"; }
    });
  });

  /* ---------- Plateformes du podcast et réseaux ---------- */
  document.querySelectorAll("[data-lien]").forEach(function(a){
    var chemin = a.getAttribute("data-lien").split("."), v = C;
    chemin.forEach(function(k){ v = v ? v[k] : ""; });
    if(v){ a.href = v; a.hidden = false; a.rel = "noopener"; a.target = "_blank"; }
    else { a.hidden = true; }
  });
  document.querySelectorAll("[data-si-vide]").forEach(function(el){
    var bloc = document.querySelector(el.getAttribute("data-si-vide"));
    if(bloc && !bloc.querySelector("a:not([hidden])")) el.hidden = false;
  });

  /* ---------- Compte à rebours du calendrier ---------- */
  document.querySelectorAll("[data-compte]").forEach(function(el){
    var cible = new Date(el.getAttribute("data-compte") + "T00:00:00");
    var j = Math.ceil((cible - new Date()) / 86400000);
    if(j > 1) el.textContent = "Ouverture de la première case dans " + j + " jours.";
    else if(j === 1) el.textContent = "La première case s'ouvre demain.";
    else el.textContent = "Le calendrier est ouvert : une nouvelle case chaque jour jusqu'au 24 décembre.";
  });

  /* ---------- Boutique ---------- */
  var zone = document.getElementById("produits");
  if(zone){
    var liste = (C.produits || []).filter(function(p){ return p.payhip || p.stripe || p.paypal || p.impression; });
    if(!C.boutiqueOuverte || !liste.length){
      var vide = document.getElementById("boutique-vide"); if(vide) vide.hidden = false;
    } else {
      var esc = function(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); };
      var sur = function(u){ return /^https:\/\//.test(u || "") ? esc(u) : ""; };
      liste = liste.map(function(p){ return {image: sur(p.image) || (/^assets\//.test(p.image||"") ? esc(p.image) : ""), alt: esc(p.alt), type: esc(p.type), titre: esc(p.titre), description: esc(p.description), prix: esc(p.prix), vendeur: esc(p.vendeur), payhip: sur(p.payhip), stripe: sur(p.stripe), paypal: sur(p.paypal), impression: sur(p.impression)}; });
      liste.forEach(function(p){
        var art = document.createElement("article"); art.className = "produit";
        var h = "";
        if(p.image) h += '<img src="' + p.image + '" alt="' + (p.alt || "") + '" loading="lazy">';
        h += '<div class="corps"><p class="note">' + (p.type || "") + '</p><h3>' + p.titre + '</h3>';
        if(p.description) h += "<p>" + p.description + "</p>";
        h += '<p class="prix">' + (p.prix || "") + '</p><p class="note">Vendu par ' + (p.vendeur || "En nuances") + '</p><div class="paiements">';
        if(p.payhip) h += '<a class="btn" href="' + p.payhip + '" rel="noopener">Acheter (carte, Apple Pay, PayPal)</a>';
        if(p.stripe) h += '<a class="btn" href="' + p.stripe + '" rel="noopener">Payer par carte avec Stripe</a>';
        if(p.paypal) h += '<a class="btn btn-contour" href="' + p.paypal + '" rel="noopener">Payer avec PayPal</a>';
        if(p.impression) h += '<a class="btn btn-contour" href="' + p.impression + '" rel="noopener">Commander l\'objet imprimé</a>';
        h += "</div></div>";
        art.innerHTML = h; zone.appendChild(art);
      });
    }
  }

  /* ---------- Vidéos YouTube chargées seulement au clic (aucun cookie avant) ---------- */
  document.querySelectorAll("[data-youtube]").forEach(function(b){
    b.addEventListener("click", function(){
      var f = document.createElement("iframe");
      f.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(b.getAttribute("data-youtube")) + "?autoplay=1";
      f.title = b.getAttribute("data-titre") || "Vidéo";
      f.allow = "autoplay; encrypted-media; picture-in-picture"; f.allowFullscreen = true;
      f.style.cssText = "width:100%;aspect-ratio:16/9;border:0;border-radius:18px";
      b.replaceWith(f);
    });
  });
  /* ---------- Tableaux : étiquette de colonne pour l'affichage en cartes sur téléphone ---------- */
  document.querySelectorAll(".tableau-defile table").forEach(function(t){
    var tetes = Array.prototype.map.call(t.querySelectorAll("thead th"), function(th){ return th.textContent.trim(); });
    t.querySelectorAll("tbody tr").forEach(function(tr){
      Array.prototype.forEach.call(tr.children, function(td, i){ if(tetes[i]) td.setAttribute("data-label", tetes[i]); });
    });
  });
})();

/* 9.8 : apparition douce des blocs au défilement */
(function () {
  document.documentElement.classList.add("js");
  var io = ("IntersectionObserver" in window) ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("vu"); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }) : null;
  window.__revele = function () {
    var liste = document.querySelectorAll(".revele:not(.vu)");
    liste.forEach(function (el, i) {
      if (!el.style.getPropertyValue("--d")) {
        var frere = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
        el.style.setProperty("--d", Math.min(frere, 6) * 90 + "ms");
      }
      if (io) io.observe(el); else el.classList.add("vu");
    });
  };
  window.__revele();
})();
