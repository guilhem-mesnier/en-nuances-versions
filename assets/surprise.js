/* La surprise du 25 décembre (version 9.22).
   Avant le 25/12/2026 : un teaser et le compte à rebours, rien d'autre.
   À partir du 25/12/2026 : on tape le code du jour (« 25 »), et paf : confettis et annonce.
   L'annonce n'est jamais en clair dans la page : elle est brouillée dans assets/surprise-paquet.js.
   Pour tester sur le Mac seulement (file:// ou 127.0.0.1) : ajouter ?date=2026-12-25 à l'adresse. */
(function(){
  var JOUR="2026-12-25", LOCAL=location.protocol==="file:"||/^(127\.0\.0\.1|localhost)$/.test(location.hostname);
  function aujourdhui(){
    var q=LOCAL&&(location.search.match(/[?&]date=(\d{4}-\d{2}-\d{2})/)||[])[1]; if(q) return q;
    try{return new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Paris",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date())}catch(e){return new Date().toISOString().slice(0,10)}
  }
  var auj=aujourdhui(), ouvert=auj>=JOUR, calme=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
  var ouvrirPaquet=function(b64,code){try{var bin=atob(b64),h=2166136261>>>0,s="en-nuances-noel-"+code,o=new Uint8Array(bin.length),i;for(i=0;i<s.length;i++){h=Math.imul(h^s.charCodeAt(i),16777619)>>>0}var x=h||1;for(i=0;i<bin.length;i++){x^=x<<13;x>>>=0;x^=x>>>17;x^=x<<5;x>>>=0;o[i]=bin.charCodeAt(i)^(x&255)}var t=new TextDecoder("utf-8",{fatal:true}).decode(o);return t.indexOf("<!--paquet-ok-->")===0?t.slice(16):null}catch(e){return null}};
  function deballer(code){ return window.EN_NUANCES_PAQUET&&code?ouvrirPaquet(window.EN_NUANCES_PAQUET,code):null; }
  var cleMemo="en-nuances-surprise-ouverte";
  var sec=document.getElementById("surprise");
  if(sec){
    var av=document.getElementById("sp-avant"), form=document.getElementById("sp-code"), champ=document.getElementById("sp-champ"), err=document.getElementById("sp-erreur"), c=document.getElementById("sp-compte");
    function ouvrir(code, fete){
      var html=deballer(code); if(!html) return false;
      var box=document.createElement("div"); box.innerHTML=html;
      av.replaceWith(box.firstElementChild); sec.classList.add("sp-jour-j");
      if(fete&&!calme){ sec.classList.add("sp-paf-anim"); confettis(sec); }
      var bt=sec.querySelector('[data-lien]'); if(bt&&window.EN_NUANCES&&window.EN_NUANCES.reseaux&&window.EN_NUANCES.reseaux.payhipParlonsMieux){bt.href=window.EN_NUANCES.reseaux.payhipParlonsMieux;bt.hidden=false}
      var h=sec.querySelector("h1"); if(h){h.setAttribute("tabindex","-1");try{h.focus({preventScroll:true})}catch(e){}}
      var rej=document.createElement("p"); rej.className="sp-rejouer"; rej.innerHTML='<button class="btn btn-contour" type="button">🎉 Encore des confettis</button>';
      var actions=sec.querySelector(".sp-actions"); if(actions&&!calme){actions.after(rej); rej.querySelector("button").addEventListener("click",function(){confettis(sec)})}
      try{localStorage.setItem(cleMemo,code)}catch(e){}
      return true;
    }
    if(ouvert){
      var memo=null; try{memo=localStorage.getItem(cleMemo)}catch(e){}
      if(!(memo&&ouvrir(memo,false))){
        var sur=av.querySelector(".sp-sur"); if(sur) sur.textContent="C'est Noël !";
        av.querySelector("h1").innerHTML='<span class="titre-pop">Le paquet</span> est arrivé.';
        av.querySelector(".chapo").textContent="Il ne reste plus qu'à l'ouvrir.";
        if(c) c.remove(); form.hidden=false; document.getElementById("sp-attente").hidden=true;
        form.addEventListener("submit",function(e){
          e.preventDefault(); var v=(champ.value||"").replace(/\D/g,"");
          if(!ouvrir(v,true)){ err.textContent=v?"Ce n'est pas le bon code. Réessaie !":"Tape d'abord le code."; form.classList.remove("sp-non"); void form.offsetWidth; form.classList.add("sp-non"); champ.select(); }
        });
      }
    } else if(c){
      var j=Math.round((Date.parse(JOUR)-Date.parse(auj))/864e5); c.textContent=j<=1?"C'est demain !":"Encore "+j+" dodos.";
    }
  }
  // Bandeau de l'accueil (aucun mot de l'annonce avant qu'on l'ouvre)
  var band=document.getElementById("surprise-bandeau");
  if(band){
    band.hidden=false;
    var bc=band.querySelector(".sp-band-compte");
    if(ouvert){band.classList.add("sp-band-ouvert");band.querySelector(".sp-band-titre").textContent="Le paquet du 25 décembre est arrivé !";band.querySelector(".sp-band-texte").textContent="Tape le code du jour pour l'ouvrir : un indice, c'est le jour de Noël.";band.querySelector(".lien-fleche").textContent="Ouvrir le paquet";if(bc)bc.remove()}
    else if(bc){var jj=Math.round((Date.parse(JOUR)-Date.parse(auj))/864e5);bc.textContent=jj<=1?"Demain !":"J − "+jj}
  }
  function confettis(hote){
    var couleurs=["#FE9951","#FB4E5F","#F5257E","#A100FF","#FFE45E","#3FCB93","#9DB9FF"], box=document.createElement("div");
    box.className="sp-confettis"; box.setAttribute("aria-hidden","true");
    var eclat=document.createElement("span"); eclat.className="sp-eclat"; box.appendChild(eclat);
    for(var i=0;i<90;i++){var s=document.createElement("i");var forme=i%3;s.className="sp-cf sp-f"+forme;s.style.setProperty("--x",(Math.random()*100).toFixed(1)+"%");s.style.setProperty("--d",(Math.random()*1.2).toFixed(2)+"s");s.style.setProperty("--t",(2.6+Math.random()*2.4).toFixed(2)+"s");s.style.setProperty("--r",(Math.random()*720-360).toFixed(0)+"deg");s.style.setProperty("--c",couleurs[i%couleurs.length]);box.appendChild(s)}
    hote.appendChild(box); setTimeout(function(){box.remove()},7600);
  }
})();
