/* Parlons mieux : vidéos YouTube et lecteur Spotify, chargés seulement au clic (aucune donnée envoyée avant). */
(function () {
  "use strict";
  function el(tag, attrs, texte) {
    var e = document.createElement(tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (texte) e.textContent = texte;
    return e;
  }
  function dateFr(iso) {
    try { return new Date(iso + "T12:00:00").toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" }); }
    catch (e) { return iso; }
  }

  /* Spotify */
  var sp = document.querySelector("[data-spotify]");
  if (sp) sp.addEventListener("click", function () {
    var id = sp.getAttribute("data-spotify");
    var f = el("iframe", {
      src: "https://open.spotify.com/embed/show/" + id + "?utm_source=generator&theme=0",
      width: "100%", height: "352", loading: "lazy", title: "Lecteur Spotify de Parlons mieux",
      allow: "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
    });
    sp.replaceWith(f);
  });

  /* YouTube */
  var liste = window.PM_VIDEOS || [];
  var grille = document.getElementById("pm-videos");
  var grande = document.getElementById("pm-grande");
  if (!grille) return;
  function jouer(v) {
    grande.hidden = false;
    grande.textContent = "";
    grande.classList.toggle("pm-grande-verticale", !!v.vertical);
    var cadre = el("div", { "class": "pm-cadre" + (v.vertical ? " pm-cadre-vertical" : "") });
    cadre.appendChild(el("iframe", {
      src: "https://www.youtube-nocookie.com/embed/" + v.id + "?autoplay=1&rel=0",
      title: v.titre, allow: "autoplay; encrypted-media; picture-in-picture; fullscreen", allowfullscreen: ""
    }));
    grande.appendChild(cadre);
    var bas = el("div", { "class": "pm-grande-bas" });
    bas.appendChild(el("h3", {}, v.titre));
    var a = el("a", { "class": "btn-plat p-youtube", href: "https://www.youtube.com/" + (v.vertical ? "shorts/" : "watch?v=") + v.id, rel: "noopener" });
    a.appendChild(el("i", { "aria-hidden": "true" }));
    a.appendChild(document.createTextNode("Voir sur YouTube"));
    bas.appendChild(a);
    grande.appendChild(bas);
    grande.scrollIntoView({ behavior: "smooth", block: "center" });
  }
  liste.forEach(function (v, i) {
    var b = el("button", { type: "button", "class": "pm-video revele" + (v.vertical ? " pm-vertical" : ""), style: "--d:" + (i * 70) + "ms" });
    var img = el("img", { src: "assets/youtube/" + v.id + ".jpg", alt: "", loading: "lazy", width: v.vertical ? "540" : "480", height: v.vertical ? "960" : "360" });
    var vignette = el("span", { "class": "pm-vignette" });
    vignette.appendChild(img);
    vignette.appendChild(el("span", { "class": "pm-play", "aria-hidden": "true" }));
    b.appendChild(vignette);
    b.appendChild(el("b", {}, v.titre));
    b.appendChild(el("small", {}, dateFr(v.date)));
    b.setAttribute("aria-label", "Regarder ici : " + v.titre);
    b.addEventListener("click", function () { jouer(v); });
    grille.appendChild(b);
  });
  if (window.__revele) window.__revele();
})();
