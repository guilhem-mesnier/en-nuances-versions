/* 24 petits pas : ouverture des cases selon la date (version 9, 27 novembre 2026)
   Une case s'ouvre si la date du jour est égale ou postérieure au jour de la case.
   Mode test : ajouter ?date=2026-12-10 à l'adresse pour simuler une date. */
(function(){
  "use strict";
  var D = window.PETITS_PAS, zone = document.getElementById("cases");
  if(!D || !zone) return;
  var annee = (window.EN_NUANCES && window.EN_NUANCES.calendrier && window.EN_NUANCES.calendrier.annee) || 2026;
  var test = new URLSearchParams(location.search).get("date");
  var aujourdhui = test && /^\d{4}-\d{2}-\d{2}$/.test(test) ? new Date(test + "T12:00:00") : new Date();
  var vus = {}; try{ vus = JSON.parse(localStorage.getItem("petits-pas-vus") || "{}"); }catch(e){}
  var dlg = document.getElementById("carte"), corps = document.getElementById("carte-contenu");

  function ouverte(j){ return aujourdhui >= new Date(annee, 11, j, 0, 0, 0); }
  function el(tag, cls, txt){ var e = document.createElement(tag); if(cls) e.className = cls; if(txt != null) e.textContent = txt; return e; }

  if(test){ var b = document.getElementById("mode-test"); if(b){ b.hidden = false; b.textContent = "Mode test : date simulée au " + aujourdhui.toLocaleDateString("fr-FR", {day:"numeric", month:"long", year:"numeric"}) + "."; } }

  D.cards.forEach(function(c){
    var sem = D.weeks[String(c.week)] || {};
    var b = el("button", "case-jour");
    b.type = "button";
    b.style.background = (sem.p && sem.p[(c.d - 1) % sem.p.length]) || sem.base || "#FFFFFF";
    b.appendChild(document.createTextNode(String(c.d)));
    b.appendChild(el("small", "", c.theme));
    var ok = ouverte(c.d);
    if(!ok) b.setAttribute("data-ferme", "1");
    if(vus[c.d]) b.setAttribute("data-ouvert", "1");
    b.setAttribute("aria-label", "Jour " + c.d + ", " + c.theme + (ok ? "" : ", pas encore ouverte"));
    b.addEventListener("click", function(){ montrer(c, sem, ok, b); });
    zone.appendChild(b);
  });

  function montrer(c, sem, ok, bouton){
    corps.textContent = "";
    var haut = el("div", "carte-haut"); haut.style.background = sem.base || "#FFFFFF";
    haut.appendChild(el("p", "", "Jour " + c.d + " · " + (sem.name || "")));
    haut.appendChild(el("h2", "", c.theme));
    corps.appendChild(haut);
    var bas = el("div", "carte-corps");
    if(!ok){
      bas.appendChild(el("p", "chapo", "Pas encore ! Cette case s'ouvre le " + c.d + " décembre. Reviens ce jour-là."));
    } else {
      bas.appendChild(el("p", "", c.lab));
      bas.appendChild(el("p", "chapo", c.r));
      var rep = el("details");
      rep.appendChild(el("summary", "", "Voir la réponse"));
      var verdict = el("p"); verdict.appendChild(el("strong", "", c.vt)); rep.appendChild(verdict);
      rep.appendChild(el("p", "", c.v));
      bas.appendChild(rep);
      bas.appendChild(el("h3", "", "La phrase du jour"));
      bas.appendChild(el("p", "", c.th));
      bas.appendChild(el("h3", "", "Ton petit pas"));
      bas.appendChild(el("p", "", c.geste));
      if(c.why){ bas.appendChild(el("h3", "", "Pourquoi ça compte")); bas.appendChild(el("p", "", c.why)); }
      if(c.src && c.src.length){
        bas.appendChild(el("h3", "", "Sources"));
        var ul = el("ul");
        c.src.forEach(function(s){ ul.appendChild(el("li", "", s[0] + " : " + s[1])); });
        bas.appendChild(ul);
      }
      if(c.sens){ var a = el("p", "note"); a.innerHTML = 'Si ce sujet te touche fort, la page <a href="aide.html">Besoin d\'aide</a> donne les numéros à appeler.'; bas.appendChild(a); }
      vus[c.d] = 1; try{ localStorage.setItem("petits-pas-vus", JSON.stringify(vus)); }catch(e){}
      bouton.setAttribute("data-ouvert", "1");
    }
    corps.appendChild(bas);
    dlg.showModal();
  }
  document.getElementById("carte-fermer").addEventListener("click", function(){ dlg.close(); });
  dlg.addEventListener("click", function(e){ if(e.target === dlg) dlg.close(); });
})();
