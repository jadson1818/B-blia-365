// Botão Ouvir: lê o capítulo em voz alta com a voz em português do próprio aparelho.
(function(){
var fala=window.speechSynthesis;
if(!fala||!window.SpeechSynthesisUtterance)return;
var st=document.createElement("style");
st.textContent='.ouvir{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 6px;padding:6px 0;position:sticky;z-index:10;background:var(--card)}.ouvir.solta{background:var(--bg)}.ouvir .btn{flex:1;width:auto;min-width:150px;font-size:18px}.ouvir .vel{flex:0 0 auto;min-width:0;font-size:14px}.ouvir p{flex:1 0 100%;margin:0;font-size:14px}.verse.lendo{background:var(--sage-soft);box-shadow:inset 3px 0 0 var(--sage)}';
document.head.appendChild(st);

var VEL=[["Voz normal",1],["Voz devagar",.75],["Voz rápida",1.25]];
var vel=+localStorage.getItem("luzVoz")||0,barra=null,caixa=null,titulo="",fila=[],pos=0,tocando=false,vez=0,guarda=null,tela=null;
if(!VEL[vel])vel=0;

function voz(){
  var v=fala.getVoices().filter(function(x){return /^pt/i.test(x.lang);});
  function nota(x){return (/^pt[-_]br/i.test(x.lang)?4:0)+(/natural|neural|google|luciana/i.test(x.name)?2:0)+(x.localService?1:0);}
  return v.sort(function(a,b){return nota(b)-nota(a);})[0];
}
// pedaços curtos: alguns celulares cortam falas longas no meio
function pedacos(t){
  var r=[],l="";
  t.split(/\s+/).forEach(function(p){
    l=l?l+" "+p:p;
    if((l.length>90&&/[.;:!?]$/.test(p))||(l.length>140&&/,$/.test(p))||l.length>190){r.push(l);l="";}
  });
  if(l)r.push(l);return r;
}
function montar(){
  fila=[{t:titulo,el:null}];
  caixa.querySelectorAll(".verse").forEach(function(el){
    pedacos(el.textContent.slice(el.querySelector(".vnum").textContent.length).trim()).forEach(function(t){fila.push({t:t,el:el});});
  });
}
function acender(el){
  document.querySelectorAll(".verse.lendo").forEach(function(n){if(n!==el)n.classList.remove("lendo");});
  if(!el||el.classList.contains("lendo"))return;
  el.classList.add("lendo");
  // rola só o quadro do texto; na tela da Bíblia, que não tem quadro, rola a página
  var a=el.getBoundingClientRect(),b=caixa.getBoundingClientRect();
  if(caixa.scrollHeight>caixa.clientHeight+4)caixa.scrollBy({top:a.top-b.top-(caixa.clientHeight-Math.min(a.height,caixa.clientHeight))/2,behavior:"smooth"});
  else el.scrollIntoView({block:"center",behavior:"smooth"});
}
function aviso(t){var p=barra.querySelector("p");p.textContent=t;p.hidden=!t;}
function desenhar(){
  if(!barra)return;
  barra.querySelector(".tocar").textContent=tocando?"⏸️ Pausar":pos?"▶️ Continuar":"🔊 Ouvir";
  barra.querySelector(".vel").textContent=VEL[vel][0];
}
// mantém a tela acesa durante a leitura, porque a voz para quando ela apaga
function acordado(sim){
  if(!sim){if(tela)tela.release().catch(function(){});tela=null;return;}
  if(navigator.wakeLock&&!tela)navigator.wakeLock.request("screen").then(function(w){if(!tocando)return w.release();tela=w;w.addEventListener("release",function(){if(tela===w)tela=null;});}).catch(function(){});
}
function pausar(){vez++;tocando=false;clearTimeout(guarda);fala.cancel();acordado(false);desenhar();}
function parar(){pausar();pos=0;acender(null);desenhar();}
function falar(){
  var n=++vez,p=fila[pos];
  if(!p){parar();return;}
  var u=new SpeechSynthesisUtterance(p.t),v=voz();
  u.lang=v?v.lang:"pt-BR";if(v)u.voice=v;u.rate=VEL[vel][1];
  acender(p.el);
  u.onstart=function(){if(n===vez)clearTimeout(guarda);};
  u.onend=function(){if(n===vez){pos++;falar();}};
  u.onerror=function(){if(n===vez){pausar();aviso("Não foi possível ler em voz alta neste aparelho.");}};
  clearTimeout(guarda);
  guarda=setTimeout(function(){if(n===vez){pausar();aviso("A voz não começou. Toque em Ouvir para tentar de novo.");}},8000);
  window.luzFala=u; // alguns navegadores perdem o fim da fala se ela não ficar guardada
  fala.speak(u);
}
function tocar(){
  if(tocando)return pausar();
  if(!caixa.querySelector(".verse"))return aviso("Espere o capítulo abrir e toque de novo.");
  if(fala.getVoices().length&&!voz())return aviso("Este aparelho não tem voz em português. Instale uma nas configurações de voz do celular.");
  aviso("");if(!pos)montar();
  fala.cancel();tocando=true;acordado(true);desenhar();falar();
}
// lê frases soltas, como as perguntas dos jogos
window.falarTexto=function(frases){
  if(tocando)pausar();
  fala.cancel();var v=voz();
  window.luzFrases=frases.map(function(t){var u=new SpeechSynthesisUtterance(t);u.lang=v?v.lang:"pt-BR";if(v)u.voice=v;u.rate=VEL[vel][1];fala.speak(u);return u;});
};
window.calarTexto=function(){fala.cancel();};
var abrirCapitulo=renderChapterInto;
renderChapterInto=function(alvo,livro,cap,cheio){
  if(barra){parar();barra.remove();barra=null;}
  caixa=document.getElementById(alvo);
  if(caixa){
    var carta=/Coríntios|Tessalonicenses|Timóteo|Pedro|João/.test(livro)?"a ":"o ";
    titulo=livro.replace(/^1 /,"Primeir"+carta).replace(/^2 /,"Segund"+carta).replace(/^3 /,"Terceir"+carta)+", "+(livro==="Salmos"?"salmo ":"capítulo ")+cap+".";
    barra=document.createElement("div");barra.className="ouvir"+(cheio?" solta":"");
    var topo=document.querySelector(".topbar");barra.style.top=(topo?topo.offsetHeight:0)+"px";
    barra.innerHTML='<button type="button" class="btn teal tocar"></button><button type="button" class="btn soft vel" aria-label="Velocidade da voz"></button><p role="status" hidden></p>';
    barra.querySelector(".tocar").onclick=tocar;
    barra.querySelector(".vel").onclick=function(){vel=(vel+1)%VEL.length;localStorage.setItem("luzVoz",vel);desenhar();if(tocando){vez++;fala.cancel();falar();}};
    caixa.before(barra);desenhar();
  }
  return abrirCapitulo.apply(this,arguments);
};
// saiu da tela de leitura: a voz para
new MutationObserver(function(){if(barra&&!barra.isConnected){parar();barra=null;}}).observe(document.body,{childList:true,subtree:true});
document.addEventListener("visibilitychange",function(){if(!document.hidden&&tocando){acordado(true);if(!fala.speaking)falar();}});
window.addEventListener("pagehide",function(){fala.cancel();});
fala.getVoices();
})();
