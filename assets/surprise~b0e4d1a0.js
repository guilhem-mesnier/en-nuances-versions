/* La surprise du 25 décembre (version 9.21). Avant le jour J : un teaser discret. À partir du 25/12/2026 : le paquet s'ouvre.
   Pour tester : ajouter ?date=2026-12-25 à l'adresse. */
(function(){
  var JOUR="2026-12-25";
  function aujourdhui(){
    var q=(location.search.match(/[?&]date=(\d{4}-\d{2}-\d{2})/)||[])[1]; if(q) return q;
    try{return new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Paris",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date())}catch(e){return new Date().toISOString().slice(0,10)}
  }
  var auj=aujourdhui(), ouvert=auj>=JOUR, calme=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Page surprise
  var sec=document.getElementById("surprise");
  if(sec){
    if(ouvert){
      var t=document.getElementById("sp-revele"), av=document.getElementById("sp-avant");
      if(t&&av){av.replaceWith(t.content.cloneNode(true)); sec.classList.add("sp-jour-j");
        if(!calme) confettis(sec);
        if(window.EnNuancesLiens) try{window.EnNuancesLiens()}catch(e){}
        var b=sec.querySelector('[data-lien]'); if(b&&window.EN_NUANCES&&window.EN_NUANCES.reseaux&&window.EN_NUANCES.reseaux.payhipParlonsMieux){b.href=window.EN_NUANCES.reseaux.payhipParlonsMieux;b.hidden=false}
      }
    } else {
      var c=document.getElementById("sp-compte");
      if(c){var j=Math.round((Date.parse(JOUR)-Date.parse(auj))/864e5); c.textContent=j<=1?"C'est demain !":"Encore "+j+" dodos.";}
    }
  }
  // Bandeau de l'accueil
  var band=document.getElementById("surprise-bandeau");
  if(band){
    band.hidden=false;
    if(ouvert){band.classList.add("sp-band-ouvert");band.querySelector(".sp-band-titre").textContent="La surprise est là : la boutique arrive !";band.querySelector(".sp-band-texte").textContent="On s'dit tout ! ouvre bientôt sa boutique, avec des guides numériques et des projets pour la nouvelle année.";band.querySelector(".lien-fleche").textContent="Ouvrir la surprise"}
  }
  function confettis(hote){
    var couleurs=["#FE9951","#FB4E5F","#F5257E","#A100FF","#FFE45E","#3FCB93","#9DB9FF"], box=document.createElement("div");
    box.className="sp-confettis"; box.setAttribute("aria-hidden","true");
    for(var i=0;i<46;i++){var s=document.createElement("i");var forme=i%3;s.className="sp-cf sp-f"+forme;s.style.setProperty("--x",(Math.random()*100).toFixed(1)+"%");s.style.setProperty("--d",(Math.random()*1.4).toFixed(2)+"s");s.style.setProperty("--t",(2.6+Math.random()*2.2).toFixed(2)+"s");s.style.setProperty("--r",(Math.random()*720-360).toFixed(0)+"deg");s.style.setProperty("--c",couleurs[i%couleurs.length]);box.appendChild(s)}
    hote.appendChild(box); setTimeout(function(){box.remove()},7000);
  }
})();
