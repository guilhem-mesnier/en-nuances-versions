/* Formulaires « Une idée » et « Une réclamation », et liens de contact avec objet déjà rempli.
   Aucun serveur : le message est écrit dans la messagerie de la personne (lien mailto),
   ou copié dans le presse-papiers. Rien n'est enregistré ni envoyé par ce site. */
(function () {
  "use strict";
  var C = window.EN_NUANCES || window.CONFIG || {};
  function adresse() { return (C.contact && C.contact.email) || "contact@en-nuances.fr"; }
  function mailto(objet, corps) {
    return "mailto:" + adresse() + "?subject=" + encodeURIComponent(objet) + (corps ? "&body=" + encodeURIComponent(corps) : "");
  }

  /* Liens de la page Contact : chaque carte ouvre la messagerie avec son objet. */
  document.querySelectorAll("[data-mail-objet]").forEach(function (a) {
    a.href = mailto("[En nuances] " + a.getAttribute("data-mail-objet"), "Bonjour,\n\n");
  });

  /* Petits confettis à l'envoi. */
  function confettis(el) {
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    var couleurs = ["#FE9951", "#FB4E5F", "#F5257E", "#A100FF", "#FFE45E", "#3FCB93", "#9DB9FF"];
    var calque = document.createElement("div");
    calque.setAttribute("aria-hidden", "true");
    calque.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:400;overflow:hidden";
    document.body.appendChild(calque);
    for (var i = 0; i < 40; i++) {
      var s = document.createElement("span"), t = 6 + Math.random() * 8;
      s.style.cssText = "position:absolute;left:" + cx + "px;top:" + cy + "px;width:" + t + "px;height:" + (t * (Math.random() < .5 ? 1 : .5)) + "px;border-radius:" + (Math.random() < .5 ? "50%" : "3px") + ";background:" + couleurs[i % couleurs.length] + ";border:1.5px solid #2A0B3D";
      calque.appendChild(s);
      var a = Math.random() * Math.PI * 2, d = 110 + Math.random() * 220;
      s.animate([
        { transform: "translate(-50%,-50%) rotate(0)", opacity: 1 },
        { transform: "translate(" + (Math.cos(a) * d) + "px," + (Math.sin(a) * d - 80) + "px) rotate(" + (Math.random() * 720 - 360) + "deg)", opacity: 1, offset: .7 },
        { transform: "translate(" + (Math.cos(a) * d) + "px," + (Math.sin(a) * d + 60) + "px) rotate(" + (Math.random() * 720) + "deg)", opacity: 0 }
      ], { duration: 1100 + Math.random() * 600, easing: "cubic-bezier(.2,.7,.3,1)", fill: "forwards" });
    }
    setTimeout(function () { calque.remove(); }, 1900);
  }

  document.querySelectorAll("form[data-formulaire]").forEach(function (f) {
    var type = f.getAttribute("data-formulaire");
    var erreur = f.querySelector("[data-erreur]");
    var merci = f.querySelector("[data-merci]");
    var zone = f.querySelector("textarea"), compteur = f.querySelector("[data-compteur]");
    if (zone && compteur) zone.addEventListener("input", function () {
      compteur.textContent = zone.value.length + " / " + zone.maxLength;
    });

    function valeur(n) { var e = f.elements[n]; return e ? String(e.value || "").trim() : ""; }
    function message() {
      var sujet = (f.querySelector('input[name="sujet"]:checked') || {}).value || "";
      var titre = valeur("objet");
      var objet = (type === "reclamation" ? "[Réclamation] " : "[Idée] ") + (sujet ? sujet + " : " : "") + titre;
      var l = ["Bonjour,", ""];
      l.push((type === "reclamation" ? "Ma réclamation concerne : " : "Mon idée concerne : ") + sujet);
      l.push("Titre : " + titre);
      if (valeur("commande")) l.push("Numéro de commande : " + valeur("commande"));
      if (valeur("date")) l.push("Date de l'achat : " + valeur("date").split("-").reverse().join("/"));
      l.push("", valeur("message"), "");
      var nom = valeur("prenom");
      l.push((nom ? nom : "") + (valeur("email") ? " (" + valeur("email") + ")" : ""));
      l.push("", "Envoyé depuis la page « " + (type === "reclamation" ? "Une réclamation" : "Une idée") + " » du site en-nuances.fr");
      return { objet: objet, corps: l.join("\n") };
    }
    function verifier() {
      var manque = [];
      if (!f.querySelector('input[name="sujet"]:checked')) manque.push("le sujet");
      ["prenom", "email", "objet", "message"].forEach(function (n) {
        var e = f.elements[n];
        if (e && e.required && !e.value.trim()) manque.push(e.closest("label").querySelector("span").firstChild.textContent.trim().toLowerCase());
      });
      var m = f.elements.email;
      if (m && m.value.trim() && !m.checkValidity()) manque.push("une adresse e-mail valide");
      if (!f.elements.accord.checked) manque.push("ton accord en bas du formulaire");
      if (manque.length) {
        erreur.textContent = "Il manque encore : " + manque.join(", ") + ".";
        erreur.hidden = false;
        erreur.scrollIntoView({ behavior: "smooth", block: "center" });
        return false;
      }
      erreur.hidden = true;
      return true;
    }

    f.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!verifier()) return;
      var m = message();
      confettis(f.querySelector(".fo-envoyer"));
      setTimeout(function () { window.location.href = mailto(m.objet, m.corps); }, 450);
      if (merci) merci.hidden = false;
    });

    var copier = f.querySelector("[data-copier]");
    if (copier) copier.addEventListener("click", function () {
      if (!verifier()) return;
      var m = message(), texte = "À : " + adresse() + "\nObjet : " + m.objet + "\n\n" + m.corps;
      var fini = function () { copier.textContent = "✅ Message copié"; setTimeout(function () { copier.textContent = "📋 Copier le message"; }, 2400); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(texte).then(fini, function () { window.prompt("Copie ce message :", texte); });
      else window.prompt("Copie ce message :", texte);
    });
  });
})();
