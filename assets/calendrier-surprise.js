/* La surprise du 25 décembre dans le calendrier (version 9.23).
   À partir du 25/12/2026 (heure de Paris), le paquet arrive, s'ouvre tout seul, confettis, puis l'annonce.
   Une fois par appareil ; un bandeau permet de la revoir. Avant le 25 : rien, pas un mot.
   Test sur le Mac seulement : ?date=2026-12-25 */
(function(){
  "use strict";
  var JOUR="2026-12-25", LOCAL=location.protocol==="file:"||/^(127\.0\.0\.1|localhost)$/.test(location.hostname), q=LOCAL&&(location.search.match(/[?&]date=(\d{4}-\d{2}-\d{2})/)||[])[1], auj=q;
  if(!auj){try{auj=new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Paris",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date())}catch(e){auj=new Date().toISOString().slice(0,10)}}
  if(auj<JOUR||!window.EN_NUANCES_PAQUET) return;
  var calme=matchMedia("(prefers-reduced-motion: reduce)").matches, MEMO="en-nuances-surprise-calendrier-vue";
  function lire(b64,code){try{var bin=atob(b64),h=2166136261>>>0,s="en-nuances-noel-"+code,o=new Uint8Array(bin.length),i;for(i=0;i<s.length;i++){h=Math.imul(h^s.charCodeAt(i),16777619)>>>0}var x=h||1;for(i=0;i<bin.length;i++){x^=x<<13;x>>>=0;x^=x>>>17;x^=x<<5;x>>>=0;o[i]=bin.charCodeAt(i)^(x&255)}var t=new TextDecoder("utf-8",{fatal:true}).decode(o);return t.indexOf("<!--paquet-ok-->")===0?t.slice(16):null}catch(e){return null}}
  var html=lire(window.EN_NUANCES_PAQUET,JOUR.slice(8)); if(!html) return;
  var hote=document.querySelector("main")||document.body, retour=null;
  var CAD='<div class="sp-cadeau"><span class="sp-couvercle"></span><span class="sp-boite"></span><span class="sp-ruban"></span><span class="sp-noeud"></span></div>';
  function confettis(ou){
    var C=["#FE9951","#FB4E5F","#F5257E","#A100FF","#FFE45E","#3FCB93","#9DB9FF"],b=document.createElement("div");b.className="sp-confettis";b.setAttribute("aria-hidden","true");
    for(var i=0;i<90;i++){var s=document.createElement("i");s.className="sp-cf sp-f"+i%3;s.style.cssText="--x:"+(Math.random()*100).toFixed(1)+"%;--d:"+(Math.random()*1.2).toFixed(2)+"s;--t:"+(2.6+Math.random()*2.4).toFixed(2)+"s;--r:"+(Math.random()*720-360).toFixed(0)+"deg;--c:"+C[i%C.length];b.appendChild(s)}
    ou.appendChild(b);setTimeout(function(){b.remove()},7600);
  }
  function montrer(){
    if(document.getElementById("cs")) return; retour=document.activeElement;
    var d=document.createElement("div");d.id="cs";d.className="cs";d.setAttribute("role","dialog");d.setAttribute("aria-modal","true");d.setAttribute("aria-label","La surprise du 25 décembre");
    d.innerHTML='<div class="cs-arrivee">'+CAD+'<p>C\'est Noël : le paquet est arrivé !</p></div><button type="button" class="cs-fermer" aria-label="Fermer la surprise">×</button>';
    document.body.appendChild(d);document.documentElement.classList.add("cs-fige");
    var x=d.querySelector(".cs-fermer");
    function fermer(){d.remove();document.documentElement.classList.remove("cs-fige");document.removeEventListener("keydown",clavier);if(retour&&retour.focus)try{retour.focus({preventScroll:true})}catch(e){}}
    function clavier(e){if(e.key==="Escape")fermer();else if(e.key==="Tab"){var f=[].filter.call(d.querySelectorAll("a[href],button"),function(n){return !n.hidden}),i=f.indexOf(document.activeElement);e.preventDefault();f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus()}}
    x.addEventListener("click",fermer);document.addEventListener("keydown",clavier);x.focus({preventScroll:true});
    function paf(){
      if(!d.isConnected) return; var a=d.querySelector(".cs-arrivee"),p=document.createElement("div");p.className="cs-page sp-jour-j";p.innerHTML='<div class="sp-scene">'+html+'</div>';a.replaceWith(p);
      var l=p.querySelector("[data-lien]"),r=window.EN_NUANCES&&window.EN_NUANCES.reseaux;if(l&&r&&r.payhipParlonsMieux){l.href=r.payhipParlonsMieux;l.hidden=false}
      var h=p.querySelector("h1");if(h){var t=document.createElement("h2");t.className="cs-titre";t.innerHTML=h.innerHTML;h.replaceWith(t)}
      if(!calme) confettis(d);
      try{localStorage.setItem(MEMO,"1")}catch(e){}
    }
    if(calme) paf(); else setTimeout(paf,2300);
  }
  var b=document.createElement("button");b.type="button";b.className="cs-bandeau";b.innerHTML='<span aria-hidden="true">🎁</span> La surprise du 25 décembre est là <b>La voir</b>';b.addEventListener("click",montrer);hote.insertBefore(b,hote.firstChild);
  var vu=null;try{vu=localStorage.getItem(MEMO)}catch(e){}
  if(!vu){var n=0,att=setInterval(function(){n++;if(!document.getElementById("n-ouverture")||n>20){clearInterval(att);montrer()}},250)}
})();
