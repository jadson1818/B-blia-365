// Tablet e computador: o app usa a tela inteira em vez de uma coluna estreita no meio.
// Abaixo de 600 de largura (celular) nenhuma regra de visual daqui vale.
//   600 a 699   uma coluna, na largura toda
//   700 a 999   tablet em pé: a tela inicial e o Diário em duas colunas
//   1000 ou mais  tablet deitado e computador: menu na lateral, e o texto ao lado dos controles
//   1400 ou mais  monitor largo: a tela inicial em três colunas
(function(){
var st=document.createElement("style");
st.textContent=
'@media(min-width:600px){'+
  'main{max-width:none;padding-left:max(24px,calc((100% - 1240px)/2));padding-right:max(24px,calc((100% - 1240px)/2))}'+
  // celular deitado: o recorte da câmera fica na lateral, e o texto não pode passar por baixo dele
  'main{padding-left:max(24px,calc(env(safe-area-inset-left,0px) + 8px),calc((100% - 1240px)/2));padding-right:max(24px,calc(env(safe-area-inset-right,0px) + 8px),calc((100% - 1240px)/2))}'+
  '.nav-bottom{max-width:none;padding-left:max(10px,calc((100% - 640px)/2));padding-right:max(10px,calc((100% - 640px)/2))}'+
  '.cena{border-radius:0}.hero p{max-width:640px}.bar .in{max-width:820px}'+
'}'+
'@media(min-width:700px){'+
  // colunas da tela inicial e do Diário
  '.cols{display:grid;grid-template-columns:repeat(var(--n,2),minmax(0,1fr));gap:20px;align-items:start;position:relative}.col{min-width:0}.col>:first-child{margin-top:0}.col>h3.parte{font-size:22px;margin:22px 4px 8px}'+
  // "Jogar agora" fica ao lado da leitura, por cima do desenho: precisa de fundo para o título ser lido
  ':root:not([data-theme="dark"]) .col .jogos-topo{background:var(--card)!important;border-radius:26px;padding:14px 18px 18px;box-shadow:0 10px 24px -14px rgba(60,70,40,.4),0 0 0 1px rgba(90,80,40,.06)!important}.col .jogos-topo{margin-bottom:14px}'+
  '.plan-grid{grid-template-columns:1fr 1fr;gap:16px}'+
  // leitura do dia: o quadro do texto aproveita a altura; perguntas não esticam demais
  '#daily-reader{max-height:60vh;max-height:calc(60dvh / var(--z,1))}main:has(>.path)>.card:not(:has(#daily-reader)){max-width:720px;margin-left:auto;margin-right:auto}main:has(>.path){padding-bottom:32px}'+
  // janelas no meio da tela, e não coladas embaixo
  '.modal-backdrop{align-items:center}'+
  // jogos: a tela toda é centralizada pela margem de dentro. Antes cada item se centralizava sozinho, e os que têm margem própria ficavam grudados à esquerda
  '#sala,#memoria,#quem{--larg:680px;padding-left:max(16px,calc((100% - var(--larg))/2));padding-right:max(16px,calc((100% - var(--larg))/2))}#sala>*,#memoria>*,#quem>*{max-width:100%}'+
  '#quem>.rostos{max-width:440px}#sala .quadros{grid-template-columns:repeat(4,1fr)}'+
  '#sala>.cp-quadro{max-width:min(640px,calc(100vh / var(--z,1) - 300px))}'+
  '#memoria:has(>.cartas){--larg:520px}#memoria:has(>.cartas[style*="repeat(4"]){--larg:640px}'+
  '#jmapa{max-width:860px}#jmapa .n{width:50px;height:50px;font-size:18px}#jmapa .tr{width:68px;height:68px;font-size:36px}#jmapa .e{font-size:17px;top:-24px}'+
  '#jd{width:min(92vw,520px);padding:24px}#jd button{font-size:18px;min-height:54px}'+
'}'+
// letra grande no tablet em pé: dois mapas lado a lado dentro da coluna espremiam o botão "Jogar"
'@media(min-width:700px) and (max-width:899px){:root.letra-maior .col .jogos-topo.par{grid-template-columns:1fr}}'+
'@media(min-width:1000px){'+
  // menu na lateral esquerda. Na leitura do dia ele some, como no celular, e o texto ganha o espaço
  'body.com-menu{padding-left:104px}'+
  // o botão "Compartilhar imagem" se apoia na altura do menu; com o menu na lateral ele ia parar fora da tela
  'body.com-menu>#cv-aviso{bottom:24px!important;left:calc(50% + 52px)}'+
  '.nav-bottom{top:0;right:auto;width:104px;padding:20px 8px;grid-template-columns:1fr;grid-auto-rows:min-content;align-content:center;gap:14px;border-top:0;border-right:1px solid var(--line)}'+
  '.nav-bottom button{min-height:66px;font-size:14px}.nav-bottom button.active{background:var(--suave);color:var(--suave-txt)}'+
  'main{padding-left:max(32px,calc((100% - 1240px)/2));padding-right:max(32px,calc((100% - 1240px)/2));padding-bottom:40px}'+
  '.cena{height:340px}.com-cena .hud{min-height:110px}.cols{gap:24px}'+
  '.ini .jogos-topo .btn[data-mapa]{min-height:210px}'+
  // aba Bíblia: controles e resultados da busca à esquerda, sempre à vista; texto à direita. Dividir por --z impede que a letra grande alargue os controles e aperte o texto
  'main.tela-biblia{display:grid;grid-template-columns:calc(340px / var(--z,1)) minmax(0,1fr);column-gap:calc(40px / var(--z,1));grid-template-rows:auto auto 1fr;align-items:start}'+
  '.tela-biblia>.topbar{grid-column:1/-1}.tela-biblia>.painel{grid-column:1;grid-row:2/span 2;position:sticky;top:78px;max-height:calc(100vh / var(--z,1) - 94px);overflow:auto;padding:2px}'+
  '.tela-biblia>.ouvir{grid-column:2;grid-row:2}.tela-biblia>.reader-box{grid-column:2;grid-row:3;min-width:0}.tela-biblia>.reader-box>*{max-width:44em}'+
  '.painel .lib-grid{grid-template-columns:1fr 122px}.painel .lib-grid .ver-sel{grid-column:1/-1}.painel .btn-row [data-b-nav]{flex:1 1 calc(50% - 4px)}.painel .btn-row .icon-btn{flex:1}'+
  // leitura do dia: título, voz e "Marcar como lido" à esquerda; texto à direita
  'main>.card:has(>#daily-reader){display:grid;grid-template-columns:calc(280px / var(--z,1)) minmax(0,1fr);column-gap:calc(32px / var(--z,1));grid-template-rows:auto auto 1fr;align-items:start;padding:24px}'+
  'main>.card:has(>#daily-reader)>*{grid-column:1}main>.card>#daily-reader{grid-column:2;grid-row:1/span 3;min-height:320px;max-height:calc(100vh / var(--z,1) - 300px)}#daily-reader>*{max-width:44em}'+
  'main>.card:has(>#daily-reader)>.btn{align-self:end}'+
  // memória deitada: as cartas cabem sem rolar
  '#memoria:has(>.cartas>.carta:nth-child(12)){--larg:min(1000px,calc((100vh / var(--z,1) - 190px)*2.3))}.cartas:has(>.carta:nth-child(12)){grid-template-columns:repeat(6,1fr)!important}'+
  '#memoria:has(>.cartas>.carta:nth-child(16)){--larg:min(1180px,calc((100vh / var(--z,1) - 190px)*3.1))}.cartas:has(>.carta:nth-child(16)){grid-template-columns:repeat(8,1fr)!important}'+
'}'+
'@media(min-width:1400px){'+
  'main{padding-left:max(40px,calc((100% - 1560px)/2));padding-right:max(40px,calc((100% - 1560px)/2))}.plan-grid{grid-template-columns:repeat(3,1fr)}'+
  'main.tela-biblia{padding-left:max(40px,calc((100% - 1300px)/2));padding-right:max(40px,calc((100% - 1300px)/2))}main:has(>.path){padding-left:max(40px,calc((100% - 1300px)/2));padding-right:max(40px,calc((100% - 1300px)/2))}'+
'}'+
'@media(min-width:700px) and (hover:hover){.btn:not(:disabled):hover,.achado:hover,.lista summary:hover{filter:brightness(1.06)}.nav-bottom button:not(.active):hover{color:var(--ink)}}';
document.head.appendChild(st);

var DUAS=matchMedia("(min-width:700px)"),LADO=matchMedia("(min-width:1000px)"),TRES=matchMedia("(min-width:1400px)");
var caixas=[],ordem=[]; // o que foi criado aqui e a ordem original, para voltar ao normal quando a tela gira

function caixa(nome){var d=document.createElement("div");d.className=nome;return d;}
function soltar(){
  appEl.classList.remove("tela-biblia");
  var p=appEl.querySelector(".painel"); // aba Bíblia: os controles voltam para o mesmo lugar, antes do botão Ouvir
  if(p){while(p.firstChild)p.before(p.firstChild);p.remove();}
  var vivas=caixas.filter(function(c){return c.isConnected;});
  if(vivas.length){
    var itens=ordem.filter(function(x){return x.isConnected;});
    // um quadro pode ter chegado depois (o de instalar, por exemplo): vai junto, no fim
    vivas.forEach(function(c){[].forEach.call(c.children,function(x){if(!x.classList.contains("col")&&itens.indexOf(x)<0)itens.push(x);});});
    itens.forEach(function(x){appEl.append(x);});
    vivas.forEach(function(c){c.remove();});
  }
  caixas=[];ordem=[];
}
function colunas(grupos){
  var g=caixa("cols");g.style.setProperty("--n",grupos.length);caixas.push(g);
  grupos.forEach(function(itens){var c=caixa("col");itens.forEach(function(x){c.append(x);});g.append(c);caixas.push(c);});
  appEl.append(g);
}
function filhos(){
  ordem=[].slice.call(appEl.children);
  return ordem.filter(function(x){return !x.matches(".cena,.topbar,.hud");});
}
// duas colunas: ler e cuidar do app | jogar. Três colunas: ler | jogar | testar o conhecimento e cuidar do app
function inicio(){
  var ler=[],jogar=[],luz=[],app=[];
  filhos().forEach(function(x){
    if(x.matches(".jogos-topo,.g-jogos"))jogar.push(x);
    else if(x.matches(".luz"))luz.push(x);
    else if(x.matches(".parte,.g-app"))app.push(x);
    else ler.push(x);
  });
  colunas(TRES.matches?[ler,jogar,luz.concat(app)]:[ler.concat(app),jogar.concat(luz)]);
}
// nova nota e notas antigas | versículos destacados
function diario(){
  var notas=[],favs=[],n=0;
  filhos().forEach(function(x){if(x.matches(".section-title"))n++;(n===2?favs:notas).push(x);});
  colunas([notas,favs]);
}
function biblia(){
  var p=caixa("painel"),itens=filhos().filter(function(x){return !x.matches(".ouvir,.reader-box");});
  itens.forEach(function(x){p.append(x);});
  appEl.querySelector(".topbar").after(p);caixas.push(p);appEl.classList.add("tela-biblia");
}
function montar(){
  soltar();
  if(S.playing)return;
  if(S.tab==="home"){if(DUAS.matches&&appEl.classList.contains("ini"))inicio();}
  else if(S.tab==="journal"){if(DUAS.matches)diario();}
  else if(S.tab==="bible"&&document.getElementById("full-reader")){if(LADO.matches)biblia();}
}
// a tela girou ou a janela mudou de tamanho: quem estava escrevendo continua no mesmo campo
function girou(){
  var campo=document.activeElement;
  montar();
  if(campo&&campo!==document.body&&campo.isConnected&&document.activeElement!==campo)campo.focus({preventScroll:true});
}
["renderHome","renderBibleTab","renderJournalTab","renderPlay","renderPlanSelector"].forEach(function(nome){
  var antes=window[nome];
  window[nome]=function(){
    appEl.classList.remove("tela-biblia");caixas=[];ordem=[];
    // "Ler o capítulo", na tela inicial, abre a Bíblia sem passar por render(): as marcas da tela inicial ficavam e bagunçavam a da Bíblia
    if(nome!=="renderHome")appEl.classList.remove("ini","com-cena");
    var r=antes.apply(this,arguments);
    if(nome!=="renderPlay"&&nome!=="renderPlanSelector")montar();
    return r;
  };
});
// marca quando o menu está na tela (na leitura do dia ele some), para abrir espaço para ele também em navegador antigo
function marcarMenu(){document.body.classList.toggle("com-menu",!!document.querySelector(".nav-bottom"));}
var menu=window.renderNav;
window.renderNav=function(){var r=menu.apply(this,arguments);marcarMenu();return r;};
marcarMenu();
[DUAS,LADO,TRES].forEach(function(m){if(m.addEventListener)m.addEventListener("change",girou);else m.addListener(girou);});
})();
