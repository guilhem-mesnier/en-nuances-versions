/* La page de la boutique (version 9.22) : elle se dévoile le 25 décembre 2026.
   Avant, la page montre seulement « Cette page se dévoile le 25 décembre ».
   Pour tester sur le Mac seulement (file:// ou 127.0.0.1) : ?date=2026-12-25 */
(function(){
  var JOUR="2026-12-25", LOCAL=location.protocol==="file:"||/^(127\.0\.0\.1|localhost)$/.test(location.hostname);
  var q=LOCAL&&(location.search.match(/[?&]date=(\d{4}-\d{2}-\d{2})/)||[])[1], auj;
  try{auj=q||new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Paris",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date())}catch(e){auj=new Date().toISOString().slice(0,10)}
  if(auj<JOUR) return;
  var b64=window.EN_NUANCES_BOUTIQUE, hote=document.getElementById("bq-coffre"); if(!b64||!hote) return;
  try{
    var html=(function(b64,code){try{var bin=atob(b64),h=2166136261>>>0,s="en-nuances-noel-"+code,o=new Uint8Array(bin.length),i;for(i=0;i<s.length;i++){h=Math.imul(h^s.charCodeAt(i),16777619)>>>0}var x=h||1;for(i=0;i<bin.length;i++){x^=x<<13;x>>>=0;x^=x>>>17;x^=x<<5;x>>>=0;o[i]=bin.charCodeAt(i)^(x&255)}var t=new TextDecoder("utf-8",{fatal:true}).decode(o);return t.indexOf("<!--paquet-ok-->")===0?t.slice(16):null}catch(e){return null}})(b64,"25"); if(!html) return;
    hote.innerHTML=html;
    document.title="La boutique On s'dit tout ! · En nuances";
    var C=window.EN_NUANCES||{};
    hote.querySelectorAll("[data-lien]").forEach(function(a){var v=C;a.getAttribute("data-lien").split(".").forEach(function(k){v=v?v[k]:""});if(v){a.href=v;a.hidden=false;a.rel="noopener";a.target="_blank"}else{a.hidden=true}});
    if(window.__revele) window.__revele();
  }catch(e){}
})();
