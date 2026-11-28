/* Site bêta : le panneau Atelier. Les choix restent sur cet appareil (localStorage). */
(function(){
  "use strict";
  var gf=document.createElement("link");gf.rel="stylesheet";gf.href="https://fonts.googleapis.com/css2?family=Lilita+One&family=Titan+One&family=Shrikhand&family=Chicle&family=Chango&family=Caprasimo&family=Sigmar&family=Bagel+Fat+One&family=Modak&family=Luckiest+Guy&family=Chewy&family=Gluten:wght@700&family=Sniglet:wght@700&family=Grandstander:wght@700&family=Rammetto+One&family=Cherry+Bomb+One&family=Bowlby+One&family=Fredoka:wght@700&family=Baloo+2:wght@700&family=DynaPuff:wght@700&family=Mochiy+Pop+One&family=Paytone+One&family=Rubik+Bubbles&family=Coiny&display=swap";document.head.appendChild(gf);
  var R=document.documentElement,K="en-nuances-beta";
  var POL=["Super Dream"].concat(["DynaPuff", "Fredoka", "Coiny", "Cherry Bomb One", "Grandstander", "Mochiy Pop One", "Paytone One", "Rubik Bubbles", "Lilita One", "Titan One", "Shrikhand", "Chicle", "Chango", "Caprasimo", "Sigmar", "Bagel Fat One", "Modak", "Luckiest Guy", "Chewy", "Gluten", "Sniglet", "Rammetto One", "Bowlby One", "Baloo 2"]);
  var CH={titre:{l:"Police des grands titres",o:[["","Super Dream (actuelle)"]].concat(POL.slice(1).map(function(p){return[p,p]}))},
          sous:{l:"Police des sous-titres",o:[["","Poppins (actuelle)"]].concat(POL.map(function(p){return[p,p]}))},
          barre:{l:"La barre",o:[["","Actuelle"],["fine","Plus fine"],["pop","Flottante pleine, rétro pop"],["verre","Flottante en Liquid Glass"],["sombre","Bleu nuit"],["centre","Logo au centre"]]},
          logos:{l:"Logos dans la barre",o:[["","Icônes et texte tapé"],["texte","Vrais logos avec leur texte"]]},
          pictos:{l:"Pictogrammes",o:[["","Actuels (au trait)"],["travailles","Travaillés (dégradés, encre)"]]}};
  var v={};try{v=JSON.parse(localStorage.getItem(K)||"{}")}catch(e){}
  function appliquer(){
    R.toggleAttribute("data-b-titre",!!v.titre);R.style.setProperty("--b-titre",v.titre?'"'+v.titre+'"':"");
    R.toggleAttribute("data-b-sous",!!v.sous);R.style.setProperty("--b-sous",v.sous?'"'+v.sous+'"':"");
    ["barre","logos","pictos"].forEach(function(k){v[k]?R.setAttribute("data-b-"+k,v[k]):R.removeAttribute("data-b-"+k)});
    try{localStorage.setItem(K,JSON.stringify(v))}catch(e){}
  }
  appliquer();
  /* Pictogrammes travaillés : ajoutés dans la barre à côté des actuels */
  var SPRITE='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="bgCal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF8A8A"/><stop offset="1" stop-color="#D8152F"/></linearGradient><linearGradient id="bgRub" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7FE3B5"/><stop offset="1" stop-color="#1E8A4C"/></linearGradient><linearGradient id="bgSac" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFD27A"/><stop offset="1" stop-color="#FF7A1A"/></linearGradient><linearGradient id="bgLiv" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9FD2FF"/><stop offset="1" stop-color="#6A4DFF"/></linearGradient>'
   +'<symbol id="b-cal" viewBox="0 0 32 32"><rect x="4" y="12" width="24" height="16" rx="4" fill="url(#bgCal)" stroke="#2A0B3D" stroke-width="2"/><rect x="2.5" y="8" width="27" height="6.5" rx="3" fill="url(#bgCal)" stroke="#2A0B3D" stroke-width="2"/><rect x="13.5" y="8" width="5" height="20" fill="url(#bgRub)" stroke="#2A0B3D" stroke-width="1.6"/><path d="M16 8c-2-5-8.5-6-8.5-2.4C7.5 8.4 13 8.6 16 8zm0 0c2-5 8.5-6 8.5-2.4 0 2.8-5.5 3-8.5 2.4z" fill="#FFE45E" stroke="#2A0B3D" stroke-width="1.8" stroke-linejoin="round"/></symbol>'
   +'<symbol id="b-sac" viewBox="0 0 32 32"><path d="M11 11V9a5 5 0 0 1 10 0v2" fill="none" stroke="#2A0B3D" stroke-width="2.2" stroke-linecap="round"/><path d="M6 11h20l-1.6 15.2A2.4 2.4 0 0 1 22 28.4H10a2.4 2.4 0 0 1-2.4-2.2z" fill="url(#bgSac)" stroke="#2A0B3D" stroke-width="2" stroke-linejoin="round"/><path d="M16 24.5s-4.8-2.8-4.8-6.1c0-1.7 1.3-2.8 2.7-2.8 1 0 1.7.5 2.1 1.2.4-.7 1.1-1.2 2.1-1.2 1.4 0 2.7 1.1 2.7 2.8 0 3.3-4.8 6.1-4.8 6.1z" fill="#fff" stroke="#2A0B3D" stroke-width="1.5"/></symbol>'
   +'<symbol id="b-liv" viewBox="0 0 32 32"><path d="M16 8.5C12.8 6.4 8.6 5.8 4 6.5v18c4.6-.7 8.8-.1 12 2 3.2-2.1 7.4-2.7 12-2v-18c-4.6-.7-8.8-.1-12 2z" fill="url(#bgLiv)" stroke="#2A0B3D" stroke-width="2" stroke-linejoin="round"/><path d="M16 8.5v18" stroke="#2A0B3D" stroke-width="2"/><path d="M21 6.6V14l1.8-1.4 1.8 1.4V6.3" fill="#FFE45E" stroke="#2A0B3D" stroke-width="1.5"/></symbol></defs></svg>';
  document.body.insertAdjacentHTML("afterbegin",SPRITE);
  [["calendrier.html","b-cal"],["boutique.html","b-sac"],["a-propos.html","b-liv"]].forEach(function(x){
    var a=document.querySelector('.nav a[href$="'+x[0]+'"]');if(!a)return;
    var ic=a.querySelector("svg");if(ic)ic.classList.add("nav-ic");
    a.insertAdjacentHTML("afterbegin",'<svg class="b-pi" viewBox="0 0 32 32" aria-hidden="true"><use href="#'+x[1]+'"/></svg>');
  });
  /* Le panneau */
  var p=document.createElement("div");p.className="b-panneau";
  var h='<div class="b-boite" hidden><h3>Atelier du site bêta</h3><p style="margin:0">Change, regarde, compare : tes choix restent sur cet appareil et suivent sur toutes les pages.</p>';
  Object.keys(CH).forEach(function(k){h+='<label>'+CH[k].l+'<select data-k="'+k+'">'+CH[k].o.map(function(o){return'<option value="'+o[0]+'"'+((v[k]||"")===o[0]?" selected":"")+">"+o[1]+"</option>"}).join("")+"</select></label>";
    if(k==="titre")h+='<div class="b-apercu" data-apercu>Parler, écouter, et mettre des nuances.</div>';});
  h+='<button type="button" class="b-raz">Tout remettre comme le vrai site</button></div><button type="button" aria-expanded="false">🎨 Atelier</button>';
  p.innerHTML=h;document.body.appendChild(p);
  document.body.insertAdjacentHTML("beforeend",'<div class="b-bandeau">Site bêta · essais</div>');
  var boite=p.querySelector(".b-boite"),bouton=p.querySelector(":scope>button"),ap=p.querySelector("[data-apercu]");
  function apercu(){ap.style.fontFamily=v.titre?'"'+v.titre+'"':'"Super Dream"'}
  apercu();
  bouton.addEventListener("click",function(){boite.hidden=!boite.hidden;bouton.setAttribute("aria-expanded",String(!boite.hidden))});
  p.querySelectorAll("select").forEach(function(s){s.addEventListener("change",function(){v[s.dataset.k]=s.value;appliquer();apercu()})});
  p.querySelector(".b-raz").addEventListener("click",function(){v={};appliquer();apercu();p.querySelectorAll("select").forEach(function(s){s.value=""})});
})();
