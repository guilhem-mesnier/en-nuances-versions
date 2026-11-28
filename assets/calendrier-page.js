/* 24 petits pas : ouverture de Noël, compte à rebours, porte à code (site En nuances). */
(function () {
  "use strict";
  var CLE = "petits-pas-code-2026";
  var P = window.PETITS_PAS_PUBLIC;
  if (!P || !window.__lancer) return;

  /* 1. Le décor et le moteur d'origine (cases vides tant que le code n'est pas donné) */
  window.__lancer(P);
  /* Le traîneau du ciel : la nouvelle illustration (Père Noël, trois rennes, nez rouge) */
  Array.prototype.forEach.call(document.querySelectorAll('.noel .sleigh'), function (s) {
    s.innerHTML = '<img src="assets/traineau.svg?v=2" alt="" width="560" height="170">';
  });

  /* 2. L'ouverture de Noël : une fois par visite */
  var ouv = document.getElementById("n-ouverture");
  if (ouv) {
    var vu = false;
    try { vu = sessionStorage.getItem("noel-ouverture") === "1"; } catch (e) {}
    if (vu || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      ouv.remove();
    } else {
      try { sessionStorage.setItem("noel-ouverture", "1"); } catch (e) {}
      document.body.appendChild(ouv);
      var t = ouv.querySelector(".n-ouv-traineau");
      t.innerHTML = '<img src="assets/traineau.svg?v=2" alt="" width="560" height="170">';
      var b = "";
      for (var i = 0; i < 40; i++) {
        var s = (2 + Math.random() * 4).toFixed(1);
        b += '<i class="n-ouv-flocon" style="left:' + (Math.random() * 100).toFixed(1) + '%;width:' + s + 'px;height:' + s +
          'px;--dx:' + ((Math.random() - .5) * 120).toFixed(0) + 'px;animation-duration:' + (3 + Math.random() * 3).toFixed(1) +
          's;animation-delay:' + (Math.random() * 2).toFixed(1) + 's"></i>';
      }
      ouv.insertAdjacentHTML("beforeend", b);
      var fermer = function () { ouv.classList.add("parti"); setTimeout(function () { ouv.remove(); }, 800); };
      ouv.addEventListener("click", fermer);
      setTimeout(fermer, 2500);
    }
  }
  function renne(x) {
    return '<g transform="translate(' + x + ' 40)"><path d="M0 30 q10 -12 34 -10 q14 0 22 8 l-4 6 q-8 -4 -18 -2 l-2 26 m-20 -28 l-4 28 m30 -26 l6 26"/>' +
      '<path d="M34 20 l6 -14 m0 0 l-6 -8 m6 8 l8 -6 M40 6 q10 -4 14 4" fill="none"/></g>';
  }

  /* 3. Le compte à rebours jusqu'au 1er décembre */
  var c = document.querySelector("[data-compte]");
  if (c) {
    var j = (window.__AUJOURDHUI || new Date());
    var cible = new Date(c.getAttribute("data-compte") + "T00:00:00");
    var n = Math.ceil((cible - j) / 86400000);
    if (n > 1) c.innerHTML = "Première case dans <b>" + n + " dodos</b>. Le 1<sup>er</sup> décembre, ça commence !";
    else if (n === 1) c.innerHTML = "Première case <b>demain</b> matin. Prépare tes chaussons !";
    else if (j.getMonth() === 11 && j.getDate() <= 24) c.innerHTML = "C'est parti : <b>case n°" + j.getDate() + "</b> ouverte aujourd'hui !";
    else c.textContent = "Le calendrier 2026 est terminé. À l'année prochaine !";
  }

  /* 4. Page d'inscription : les 24 vraies cases, fermées, sans leur contenu */
  if (!window.PETITS_PAS_CHIFFRE && document.getElementById("weeks")) {
    for (var d = 1; d <= 24; d++) P.cards.push({ d: d, week: Math.ceil(d / 6), icon: "flocon", theme: "Surprise" });
    window.__rendre();
    document.querySelectorAll("#weeks .door").forEach(function (b) {
      b.classList.add("lock"); b.classList.remove("open");
      b.onclick = function () {
        b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake");
        var t = document.getElementById("toast");
        if (t) { t.textContent = "Case " + b.dataset.d + " : inscris-toi pour recevoir ton code, et elle s'ouvrira le " + b.dataset.d + " décembre."; t.style.opacity = 1; setTimeout(function () { t.style.opacity = 0; }, 2600); }
        document.getElementById("inscription").scrollIntoView({ behavior: "smooth", block: "center" });
      };
    });
  }

  /* 4. La porte à code */
  var form = document.getElementById("porte-form");
  if (!form || !window.PETITS_PAS_CHIFFRE) return;
  var champ = document.getElementById("porte-code");
  var msg = document.getElementById("porte-message");
  var porte = document.getElementById("porte");
  function norm(s) { return String(s || "").toUpperCase().replace(/[^A-Z0-9]/g, ""); }
  function b64(s) { return Uint8Array.from(atob(s), function (ch) { return ch.charCodeAt(0); }); }
  async function ouvrir(code) {
    var C = window.PETITS_PAS_CHIFFRE;
    var base = await crypto.subtle.importKey("raw", new TextEncoder().encode(code), "PBKDF2", false, ["deriveKey"]);
    var cle = await crypto.subtle.deriveKey({ name: "PBKDF2", salt: b64(C.s), iterations: C.t, hash: "SHA-256" }, base,
      { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
    var clair = await crypto.subtle.decrypt({ name: "AES-GCM", iv: b64(C.iv) }, cle, b64(C.c));
    return JSON.parse(new TextDecoder().decode(clair));
  }
  async function entrer(code, silencieux) {
    code = norm(code);
    if (code.length < 4) { if (!silencieux) dire("Ton code fait 6 caractères : regarde dans l'e-mail « 24 petits pas »."); return; }
    if (!silencieux) dire("Le lutin vérifie ton code…");
    try {
      var d = await ouvrir(code);
      P.cards = d.cards; P.bonus = d.bonus;
      try { localStorage.setItem(CLE, code); } catch (e) {}
      porte.hidden = true;
      document.getElementById("zone-cases").hidden = false;
      document.getElementById("barre-cases").hidden = false;
      window.__rendre();
      var q = new URLSearchParams(location.search).get("date");
      if (q) { var m = document.getElementById("mode-test"); m.hidden = false; m.textContent = "Essai : le site se croit au " + q + "."; }
      if (!silencieux) { bonbons(form); setTimeout(function () { document.getElementById("weeks").scrollIntoView({ behavior: "smooth", block: "start" }); }, 900); }
    } catch (e) {
      try { localStorage.removeItem(CLE); } catch (e2) {}
      if (!silencieux) {
        dire("Ce code ne marche pas. Vérifie les lettres et les chiffres (O et 0, I et 1).");
        porte.classList.remove("secoue"); void porte.offsetWidth; porte.classList.add("secoue");
      }
    }
  }
  function dire(t) { msg.textContent = t; }
  /* Bon code : une pluie de bonbons, d'étoiles et de flocons qui s'envolent (1,6 s) */
  function bonbons(el) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var r = el.getBoundingClientRect(), x0 = r.left + r.width / 2, y0 = r.top + r.height / 2;
    var choix = ["🍬", "🍭", "⭐", "❄️", "🎁", "✨", "🍬", "🎄", "🍭", "❤️"];
    var boite = document.createElement("div");
    boite.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:400;overflow:hidden";
    document.body.appendChild(boite);
    for (var i = 0; i < 46; i++) {
      var s = document.createElement("span");
      s.textContent = choix[i % choix.length];
      s.style.cssText = "position:absolute;left:" + x0 + "px;top:" + y0 + "px;font-size:" + (18 + Math.random() * 20).toFixed(0) + "px;will-change:transform,opacity";
      boite.appendChild(s);
      var a = Math.random() * Math.PI * 2, d = 140 + Math.random() * 320;
      var dx = Math.cos(a) * d, dy = Math.sin(a) * d * .7 - 160 - Math.random() * 160;
      s.animate([
        { transform: "translate(-50%,-50%) scale(.3) rotate(0deg)", opacity: 1 },
        { transform: "translate(calc(-50% + " + dx + "px),calc(-50% + " + dy + "px)) scale(1.1) rotate(" + (Math.random() * 540 - 270).toFixed(0) + "deg)", opacity: 1, offset: .7 },
        { transform: "translate(calc(-50% + " + dx * 1.1 + "px),calc(-50% + " + (dy + 120) + "px)) scale(.9) rotate(" + (Math.random() * 720 - 360).toFixed(0) + "deg)", opacity: 0 }
      ], { duration: 1300 + Math.random() * 500, easing: "cubic-bezier(.2,.7,.3,1)", fill: "forwards" });
    }
    setTimeout(function () { boite.remove(); }, 2000);
  }
  form.addEventListener("submit", function (e) { e.preventDefault(); entrer(champ.value, false); });
  var depuisLien = new URLSearchParams(location.search).get("code");
  var garde = null;
  try { garde = localStorage.getItem(CLE); } catch (e) {}
  if (depuisLien) { champ.value = norm(depuisLien); entrer(depuisLien, false); }
  else if (garde) entrer(garde, true);
})();
