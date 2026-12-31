// Visual do app: "Livro ilustrado" de dia e "Noite calma" à noite. A escolha fica em P.tema (auto, claro ou escuro).
(function(){
var DIA=':root:not([data-theme="dark"])',NOITE=':root[data-theme="dark"]';
var st=document.createElement("style");
st.textContent=
[["Baloo 2","baloo2","600 800"],["Nunito","nunito","500 800"],["Literata","literata","400 700"],["Outfit","outfit","400 700"]].map(function(f){
  return '@font-face{font-family:"'+f[0]+'";src:url(./fonte-'+f[1]+'.woff2) format("woff2");font-weight:'+f[2]+';font-display:swap}';}).join("")+
DIA+'{--bg:#FFFAF0;--bg-soft:#F5EEDC;--card:#FFFDF7;--ink:#2B3A33;--mute:#5A675F;--line:#E9DFC6;--gold:#B4430F;--gold-soft:#FFE7A8;--sage:#2F6F3A;--sage-soft:#DCEFE9;--teal:#14574B;--teal-soft:#DCEFE9;--acao:#C94A14;--acao-txt:#fff;--sombra-acao:#963509;--suave:#DCEFE9;--suave-txt:#14574B;--font-sans:Nunito,system-ui,sans-serif;--font-serif:Nunito,system-ui,sans-serif;--titulo:"Baloo 2",Nunito,sans-serif}'+
NOITE+'{--bg:#0F2526;--bg-soft:#1B3A3A;--card:#16302F;--ink:#E9F3EC;--mute:#B5CDC6;--line:#2B5050;--gold:#F3B79B;--gold-soft:rgba(243,183,155,.17);--sage:#8FD0A8;--sage-soft:#244A49;--teal:#9ED6CF;--teal-soft:#244A49;--acao:#F3B79B;--acao-txt:#3A1A10;--sombra-acao:transparent;--suave:#254A49;--suave-txt:#E9F3EC;--font-sans:Outfit,system-ui,sans-serif;--font-serif:Literata,Georgia,serif;--titulo:Literata,Georgia,serif;color-scheme:dark}'+
'body{overflow-x:hidden}main{position:relative}'+
'h1,h2,h3{font-family:var(--titulo);letter-spacing:0;line-height:1.1}'+NOITE+' :is(h1,h2,h3){font-weight:600}'+
// topo
'.topbar{background:var(--bg);color:var(--ink);border:0;border-radius:0;box-shadow:none}'+
'.brand-mark{background:url(./img/logo-topo.webp) center/cover;width:44px;height:44px;box-shadow:none}.brand-mark svg{display:none}.brand-txt b{font:800 20px/1.1 var(--titulo)}.brand-txt small{color:var(--mute)}'+NOITE+' .brand-txt b{font-weight:600}'+
'.topbar .icon-btn{background:var(--suave);color:var(--suave-txt);width:44px;height:44px}'+
// botões e quadros
'.btn,'+NOITE+' .btn:not(.soft){background:var(--acao);color:var(--acao-txt);font-weight:800;font-size:17px;border-radius:16px}'+DIA+' .btn:not(.soft){box-shadow:0 4px 0 var(--sombra-acao)}'+DIA+' .btn:not(.soft):active{transform:translateY(3px);box-shadow:0 1px 0 var(--sombra-acao)}'+NOITE+' .btn{font-weight:600;box-shadow:none}'+
DIA+' .btn.teal{background:var(--teal);--sombra-acao:#0B3A32}'+NOITE+' :is(.node.done,.node.cur){color:#0F2526}'+NOITE+' .verse{font-weight:400}'+
'.btn.soft{background:var(--suave);color:var(--suave-txt);border:0}.btn.sm{font-size:14px;min-height:44px}'+
'.btn.bad,'+NOITE+' .btn.bad{background:var(--bad);color:#fff;--sombra-acao:#8d2f3a}'+NOITE+' .btn.bad{color:#2a0c10}'+
'.card,.plan-card{border-radius:26px;border-color:var(--line)}'+DIA+' .card{border-color:transparent;box-shadow:0 10px 24px -14px rgba(60,70,40,.4),0 0 0 1px rgba(90,80,40,.06)}'+NOITE+' .card{border:0;box-shadow:none}'+
'.reader-box{border:0;background:none;box-shadow:none;border-radius:0;padding:0 8px}.nav-bottom{border-top:1px solid var(--line);box-shadow:none;background:var(--card)}'+NOITE+' .nav-bottom{background:#0B1D1E;border:0}'+
'.nav-bottom button.active{color:var(--gold)}.nav-bottom button.active span{background:none}.nav-bottom button{font-size:13px}'+
'.jb i{background:var(--sage)}'+NOITE+' .jb i{background:var(--acao)}'+
// tela inicial com o desenho do livro
'.cena{position:absolute;top:0;left:0;right:0;height:310px;background-size:cover;background-position:50% 30%}'+
'.com-cena .topbar{position:relative;background:none;margin-bottom:8px}.com-cena .hud{position:relative;min-height:86px;align-items:flex-start}'+
'.com-cena .brand{background:var(--bg);border-radius:18px;padding:5px 14px 5px 5px}.com-cena .topbar .icon-btn{background:var(--bg);color:var(--ink)}.com-cena .pill{background:var(--bg);border:0;color:var(--gold);font-size:15px}'+
'.hoje{position:relative}.hoje h2{font-size:34px!important;margin:4px 0 8px}.hoje .btn{margin-top:12px}.hoje .btn-row .btn{margin-top:0}'+
NOITE+' .cena{height:440px;background-position:50% 0}'+NOITE+' .cena::after{content:"";position:absolute;inset:0;background:linear-gradient(#0f252688,#0f252633 25%,#0f2526e0 56%,#0f2526 82%)}'+
NOITE+' .com-cena .hud{min-height:150px}'+NOITE+' .hoje{background:none;padding:0 2px 6px}'+
// jogos com o mapa no fundo
'.jogos-topo{background:none!important;box-shadow:none!important;border:0;padding:0}.jogos-topo .btn[data-mapa]{min-height:92px;justify-content:flex-start;align-items:flex-end;text-align:left;border-radius:22px;padding:12px 14px;color:#fff!important;font:800 18px/1.2 var(--titulo);background-size:cover!important;background-position:50% 45%!important;box-shadow:none!important;text-shadow:0 1px 4px #000}'+
'.jogos-topo:has([data-mapa]:nth-of-type(3)){display:grid;grid-template-columns:1fr 1fr;gap:10px}.jogos-topo:has([data-mapa]:nth-of-type(3)) :is(h3,p){grid-column:1/-1}.jogos-topo:has([data-mapa]:nth-of-type(3)) .btn{margin:0!important;min-height:112px;font-size:16px}'+
// o primeiro mapa é o destaque da tela
'.jogos-topo h3{font-size:24px}.jogos-topo h3+.btn[data-mapa]{min-height:230px;font-size:23px;flex-direction:column;align-items:flex-start;justify-content:flex-end;gap:10px}.jogos-topo h3+.btn[data-mapa]::after{content:"▶ Jogar";background:#E9A52F;color:#1b2b20;text-shadow:none;border-radius:999px;padding:10px 22px;font-size:18px}'+
// escolha do visual
'.icon-btn{min-width:44px;min-height:44px}.back{min-height:44px}details>summary{min-height:44px;align-content:center}.btn:disabled{opacity:.4}'+
'.escolha{display:grid;gap:10px;margin:14px 0}.escolha .btn{justify-content:space-between;min-height:58px;text-align:left}.escolha small{font-weight:500;font-size:14px}';
document.head.appendChild(st);

function mapa(ref){return "./img/"+(window.fundoLivro?fundoLivro(ref):"genesis")+".webp";}
function vestir(){
  var antes=P.theme;aplicarTema();
  return antes!==P.theme;
}
var casa=renderHome,diaTela="";
renderHome=function(){
  vestir();diaTela=todayStr(0);casa.apply(this,arguments);
  appEl.classList.remove("com-cena");
  if(!P.activePlan||S.choosePlan)return;
  var plano=getPlan(P.activePlan),pr=getPlanProgress(plano.id),lista=pr.dia<plano.days?chaptersForDay(plano,pr.dia):[];
  var c=lista[pr.chIndex]||lista[0]||[65,22],hud=appEl.querySelector(".hud"),hoje=appEl.querySelector(".hoje"),comecar=appEl.querySelector("[data-start-day]");
  if(!hud||!hoje)return;
  var cena=document.createElement("div");cena.className="cena";cena.style.backgroundImage="url("+mapa(B[c[0]][0]+" "+c[1]+":1")+")";
  appEl.prepend(cena);appEl.classList.add("com-cena");
  if(comecar&&window.speechSynthesis&&window.SpeechSynthesisUtterance){
    var o=document.createElement("button");o.className="btn soft";o.dataset.ouvirHoje="1";o.textContent="🔊 Ouvir";comecar.after(o);
  }
};
// "Ouvir" da tela inicial: abre a leitura e começa a voz
document.addEventListener("click",function(e){
  if(!e.target.closest||!e.target.closest("[data-ouvir-hoje]"))return;
  appEl.querySelector("[data-start-day]").click();
  var n=0,t=setInterval(function(){
    var b=document.querySelector(".ouvir .tocar");
    if(!S.playing||++n>50)return clearInterval(t);
    if(b&&document.querySelector("#daily-reader .verse")){clearInterval(t);b.click();}
  },100);
});
// as outras telas não têm o desenho no topo
var tudo=render;
render=function(){appEl.classList.remove("com-cena");return tudo.apply(this,arguments);};
var topo=jogoTopo;
window.jogoTopo=function(){
  return topo().replace('class="card"','class="card jogos-topo"').replace(/style="margin-top:8px" (data-jogo="\d+" data-mapa="([^"]+)")/g,function(_,d,m){
    return 'style="margin-top:8px;background-image:linear-gradient(#0002,#000b),url(./img/'+m+'.webp)" '+d;});
};
window.abrirTema=function(){
  modalEl.innerHTML='<div class="modal-backdrop" data-close-modal="1"><div class="modal-sheet" role="dialog" aria-label="Visual do app"><h2>Visual do app</h2><div class="escolha">'+
    [["auto","Automático","claro de dia, escuro à noite"],["claro","Sempre claro",""],["escuro","Sempre escuro",""]].map(function(o){
      var on=P.tema===o[0];
      return '<button class="btn'+(on?"":" soft")+'" data-tema="'+o[0]+'" aria-pressed="'+on+'"><span>'+o[1]+(o[2]?'<br><small>'+o[2]+'</small>':'')+'</span>'+(on?"✓":"")+'</button>';}).join("")+
    '</div><button class="btn soft sm" style="width:100%" data-close-modal="1">Fechar</button></div></div>';
};
document.addEventListener("click",function(e){
  var b=e.target.closest&&e.target.closest("[data-tema]");if(!b)return;
  P.tema=b.dataset.tema;aplicarTema();saveState();modalEl.innerHTML="";
  // no meio da leitura ou da pergunta só troca as cores, sem recomeçar a tela
  if(!S.playing&&S.tab!=="bible")render();
});
// o app ficou aberto e virou noite, ou virou o dia: troca só se estiver parado na tela inicial
function conferirHora(){
  if(document.hidden||S.playing||S.tab!=="home"||modalEl.innerHTML||document.querySelector("#jogo,#memoria,#quem,#sala,dialog[open]"))return;
  if(vestir()||diaTela!==todayStr(0))render();
}
document.addEventListener("visibilitychange",conferirHora);
window.addEventListener("focus",conferirHora);
setInterval(conferirHora,60000);

// ---- botão voltar do celular: fecha a tela de cima em vez de sair do app
// cada tela aberta vale um passo no histórico; na tela inicial, voltar sai do app como sempre
var passos=(history.state&&history.state.luz)||0,esperando=false,marcado=0,socorro=0;
history.scrollRestoration="manual";
function abertas(){
  var tem=function(s){return document.querySelector(s)?1:0;};
  return (S.tab!=="home"||S.choosePlan?1:0)+(S.playing?1:0)+tem("#jogo")+tem("#memoria,#quem,#sala")+(modalEl.innerHTML?1:0);
}
function fecharUma(){
  var t=document.querySelector("#memoria,#quem,#sala"),g=document.getElementById("jogo");
  if(modalEl.innerHTML)modalEl.innerHTML="";
  else if(t)t.querySelector(".volta").click();
  else if(g)g.querySelector("[data-v]").click();
  else{if(S.playing)S.playing=false;else{S.choosePlan=false;S.tab="home";}barEl.innerHTML="";render();scrollTo(0,0);}
}
function acertar(){
  marcado=0;if(esperando)return;
  var n=abertas();
  while(passos<n)history.pushState({luz:++passos},"");
  if(passos>n){
    esperando=true;history.go(n-passos);
    socorro=setTimeout(function(){esperando=false;passos=n;},1000);
  }
}
function marcar(){if(!marcado)marcado=setTimeout(acertar,60);}
window.addEventListener("popstate",function(){
  passos=(history.state&&history.state.luz)||0;
  if(esperando){esperando=false;clearTimeout(socorro);marcar();return;}
  var d=document.querySelector("dialog[open]");
  if(d)d.close();
  else for(var i=0;i<6&&abertas()>passos;i++)fecharUma();
  marcar();
});
new MutationObserver(marcar).observe(document.body,{childList:true,subtree:true});
})();
