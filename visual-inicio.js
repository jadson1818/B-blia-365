// Tela inicial em quatro partes: ler, jogar o mapa, testar o conhecimento e cuidar do app.
// Nada é apagado: os mesmos quadros são só colocados em outra ordem, e o que se usa pouco fica fechado numa lista.
(function(){
var DIA=':root:not([data-theme="dark"])',NOITE=':root[data-theme="dark"]';
var st=document.createElement("style");
st.textContent=
// ---- 1. leitura: um botão forte só; Ouvir e "só 1 capítulo" lado a lado
'.ini .hoje .junto{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}.ini .hoje .junto .btn{margin:0;width:100%;min-height:54px;padding:6px 8px;font-size:16px;line-height:1.2;text-wrap:balance}.ini .hoje .junto .btn:only-child{grid-column:1/-1}'+
'.ini .hoje.feita h2{font-size:28px!important}.ini .hoje.feita .jb{display:none}'+
// os botões fortes dos outros quadros ficam suaves: a leitura é a ação principal da tela
'.ini .calmo{background:var(--suave)!important;color:var(--suave-txt)!important;box-shadow:none!important;transform:none!important}'+
// ---- 3. testar o conhecimento (o quadro "Luz de hoje")
'.ini .luz-mais{display:grid;grid-template-columns:1fr 1fr}.ini .luz-mais button{min-height:54px;padding:8px 4px;font:700 16px/1.2 var(--font-sans);background:var(--bg-soft);border:0}.ini .luz-mais .toda{grid-column:auto}.ini .luz-mais button:last-child:nth-child(odd){grid-column:1/-1}'+
// ---- 2. jogos: mapas lado a lado e, no mesmo quadro, a lista completa e as figurinhas
'.ini .jogos-topo{margin-bottom:10px}.ini .jogos-topo h3{font-size:22px;margin:6px 4px 8px}.ini .jogos-topo.par{display:grid;grid-template-columns:1fr 1fr;gap:10px}.ini .jogos-topo.par h3{grid-column:1/-1;margin-bottom:-2px}'+
'.ini .jogos-topo .btn[data-mapa]{margin:0!important;min-height:158px;flex-direction:column;align-items:flex-start;justify-content:flex-end;gap:4px;font-size:18px;line-height:1.15;padding:12px;overflow-wrap:anywhere;box-shadow:inset 0 -160px 50px -50px #0007!important}.ini .jogos-topo .btn[data-mapa].longo{box-shadow:inset 0 0 0 200px #0007!important;font-size:17px}.ini .jogos-topo .btn[data-mapa] small{font:600 14px/1.25 var(--font-sans)}'+
'.ini .jogos-topo .btn[data-mapa]::after,.ini .jogos-topo h3+.btn[data-mapa]::after{content:"▶ Jogar";background:#E9A52F;color:#1b2b20;text-shadow:none;border-radius:999px;padding:7px 16px;font:800 16px/1.2 var(--titulo);margin-top:4px}'+
// ---- listas que abrem no lugar
'.lista{background:var(--card);border-radius:26px;padding:4px 18px;margin-bottom:14px}'+DIA+' .lista{box-shadow:0 10px 24px -14px rgba(60,70,40,.4),0 0 0 1px rgba(90,80,40,.06)}'+
'.lista>*{background:none!important;border:0!important;border-radius:0!important;box-shadow:none!important;margin:0!important;padding:0!important}.lista>*+*{border-top:1px solid var(--line)!important}'+
'.lista>details>summary{display:flex;align-items:center;gap:12px;min-height:58px;padding:8px 0;list-style:none;font-size:17px;font-weight:700;cursor:pointer}.lista>details>summary::-webkit-details-marker{display:none}.lista>details>summary::after{content:"";flex:none;width:9px;height:9px;margin:-4px 4px 0 auto;border:solid var(--mute);border-width:0 2.5px 2.5px 0;transform:rotate(45deg)}.lista>details[open]>summary::after{transform:rotate(225deg);margin-top:5px}'+
'.lista>details[open]{padding-bottom:18px!important}.lista summary>span{min-width:0}.lista summary>.ico{flex:none;width:40px;font-size:24px;line-height:1;text-align:center}.lista summary small{display:block;font-size:14px;font-weight:500;color:var(--mute)}'+
'.lista>details>.card{background:none!important;border:0!important;box-shadow:none!important;border-radius:0!important;padding:0;margin:0}.lista>details>.card>h3:first-child{display:none}'+
'.lista .jr{width:40px;height:40px;background:radial-gradient(closest-side,var(--card) 70%,transparent 72%),conic-gradient(var(--gold) calc(var(--p)*1%),var(--line) 0)}.lista .jr b{display:none}.lista .jg:first-of-type{border-top:0;margin-top:0;padding-top:4px}'+
'.lista .quadro-inst{padding:9px 0!important}.lista .quadro-inst>img{width:40px;height:40px;border-radius:10px}.lista .quadro-inst>div{display:flex;align-items:center;gap:12px}.lista .quadro-inst h3{flex:1;font:700 17px/1.2 var(--font-sans)}.lista .quadro-inst .btn{width:auto;margin:0!important;min-height:44px;padding:8px 16px;font-size:16px}'+
'.ini>h3.parte{font-size:22px;margin:22px 4px 8px}';
document.head.appendChild(st);

var aberta={}; // o que a pessoa abriu continua aberto quando ela volta de um jogo
document.addEventListener("toggle",function(e){var k=e.target.dataset&&e.target.dataset.lista;if(k)aberta[k]=e.target.open;},true);
function um(s,r){return (r||appEl).querySelector(s);}
function dono(s){var x=um(s);while(x&&x.parentElement!==appEl)x=x.parentElement;return x;}
function guardado(k){try{return localStorage.getItem(k)||"";}catch(e){return "";}}
function linha(k,desenho,titulo,sub,corpo){
  var d=document.createElement("details");d.dataset.lista=k;d.open=!!aberta[k];
  d.innerHTML='<summary>'+desenho+'<span>'+titulo+(sub?'<small>'+sub+'</small>':'')+'</span></summary>';
  d.append(corpo);return d;
}
function grupo(nome){var g=document.createElement("div");g.className="lista "+nome;return g;}

// quais planos já tiveram a leitura concluída hoje (P.ult guarda só o dia, não o plano)
window.leuHoje=function(id){var l=P.j&&P.j.leu;return !l||l.d!==todayStr(0)||!Array.isArray(l.p)||l.p.indexOf(id)>=0;};
var ler=renderPlay;
renderPlay=function(){
  var r=ler.apply(this,arguments);
  if(S.L.length&&S.i>=S.L.length&&P.activePlan&&P.j){
    var l=P.j.leu,h=todayStr(0);if(!l||l.d!==h||!Array.isArray(l.p))l=P.j.leu={d:h,p:[]};
    if(l.p.indexOf(P.activePlan)<0){l.p.push(P.activePlan);saveState();}
  }
  return r;
};

function arrumar(){
  var hoje=um(".hoje");if(!hoje)return;
  appEl.classList.add("ini");
  var plan=getPlan(P.activePlan),pr=getPlanProgress(plan.id),luz=dono(".luz"),jogos=um(".jogos-topo");

  // 1. leitura
  var ouvir=um("[data-ouvir-hoje]",hoje),curto=um("[data-j=curto]",hoje),comecar=um("[data-start-day]",hoje);
  // já leu hoje NESTE plano e ainda não começou o dia seguinte. Quem acabou de trocar de plano ou de entrar num grupo ainda tem o que ler
  var leu=P.ult===todayStr(0)&&pr.dia>0&&leuHoje(plan.id),feita=comecar&&leu&&!pr.chIndex;
  if(feita){
    if(ouvir)ouvir.textContent="🔊 Ouvir o próximo dia";
    if(curto){var sobra=curto.parentElement;curto.remove();curto=null;if(sobra!==hoje&&!sobra.children.length)sobra.remove();}
  }else if(P.ult===todayStr(0)&&!leu){
    var sm=um("small",hoje);if(sm)sm.textContent=sm.textContent.replace(/^Leitura de hoje feita \S+/,"Hoje");
  }
  if(comecar&&(ouvir||curto)){
    var j=document.createElement("div");j.className="junto";comecar.after(j);
    if(ouvir)j.append(ouvir);
    if(curto){var velha=curto.parentElement;curto.className="btn soft";j.append(curto);if(velha!==hoje&&!velha.children.length)velha.remove();}
  }
  // a tela diz que acabou, em vez de parecer que falta
  if(feita){
    var h=um("h2",hoje),prox=h.textContent,p=um("p.muted",hoje);
    hoje.classList.add("feita");
    var ig=plan.id==="igreja"&&P.j.igreja; // lendo com a igreja, o número do dia é o do grupo
    um("small",hoje).textContent=(ig?"⛪ "+(ig.nome||"Com a igreja")+" · dia ":"Dia ")+(pr.dia+(ig&&!P.j.red.igreja?ig.n0:0))+" concluído";
    h.textContent="Leitura de hoje feita ✅";
    if(p)p.textContent="Se quiser adiantar: "+prox+".";
    comecar.textContent="Ler o próximo dia";comecar.classList.add("calmo");
  }

  // 2. o mapa sobe para logo depois da leitura (e do aviso "Que bom te ver!", quando ele aparece)
  var ref=dono("[data-j=red]")||hoje;
  if(jogos){
    ref.after(jogos);ref=jogos;
    var bs=jogos.querySelectorAll("[data-mapa]");jogos.classList.toggle("par",bs.length>1);
    bs.forEach(function(b){ // "🗺️ Êxodo · Nível 3 de 14 · ★ 5" vira nome em cima e nível embaixo
      var t=b.textContent.replace(/^\S+\s/,"").split(" · ");
      if(t[0].length>16)b.classList.add("longo"); // nome de três linhas sobe até a parte clara do desenho
      b.innerHTML="<span>"+esc(t[0])+"</span><small>"+esc(t.slice(1).join(" · ").replace("★ ","★\u00a0"))+"</small>";
    });
  }
  var todos=um("[data-pasta=jogos]"),figs=um("[data-pasta=figs]");
  if(todos||figs){var g=grupo("g-jogos");ref.after(g);if(todos)g.append(todos);if(figs)g.append(figs);ref=g;}

  // 3. testar o conhecimento
  if(luz){
    ref.after(luz);
    var acesa=um("h3",luz).textContent.indexOf("acesa")>=0;
    um("h3",luz).textContent="✨ Testar o conhecimento";
    um("p.muted",luz).textContent=acesa?"Luz de hoje acesa ✅ Até amanhã, se Deus quiser.":"Leia ou jogue um pouquinho para acender a luz de hoje.";
    var perg=um("[data-luz=perguntas]",luz);if(perg&&!feita)perg.classList.add("calmo");
  }

  // 4. jornada e cuidados do app, no fim, em linhas que abrem
  var jt=um(".jt"),hora=dono("#jh"),copia=dono("[data-prog=guardar]"),inst=um(".quadro-inst");
  var fim=grupo("g-app"),t=document.createElement("h3");t.className="parte";t.textContent="Meu progresso e o app";
  if(jt){
    var quadro=dono(".jt"),anel=um(".jr",jt),frase=um("p",jt).textContent,pc=um(".jr b",jt).textContent;
    var d=linha("jornada",anel.outerHTML,"Sua jornada",esc(pc+": "+frase),quadro);jt.remove();fim.append(d);
  }
  if(hora){var av=guardado("luzLembrete");fim.append(linha("hora",'<span class="ico" aria-hidden="true">⏰</span>',"Hora da leitura",av?"Aviso todos os dias às "+esc(av):"Receba um aviso no celular",hora));}
  if(copia){var c=guardado("luzCopia").split("-").reverse().join("/");fim.append(linha("copia",'<span class="ico" aria-hidden="true">💾</span>',"Guardar meu progresso",c?"Última cópia: "+esc(c):"Para quando trocar de celular",copia));}
  if(inst)fim.prepend(inst);
  if(fim.children.length)appEl.append(t,fim);
  fim.querySelectorAll(".btn:not(.soft)").forEach(function(b){b.classList.add("calmo");});
}
// a janela das 3 perguntas usa o mesmo nome do quadro
var quiz=JOGO.quiz;
JOGO.quiz=function(lista,titulo){
  var a=[].slice.call(arguments);if(titulo==="Luz de hoje")a[1]="Testar o conhecimento";
  return quiz.apply(this,a);
};
// o quadro de instalar pode chegar ou sair depois que a tela já foi desenhada
document.addEventListener("luz-convite",function(){
  var i=um(".quadro-inst"),f=um(".g-app");
  if(i&&f&&!f.contains(i)){f.prepend(i);um(".btn",i).classList.add("calmo");}
});
var casa=renderHome;
renderHome=function(){
  appEl.classList.remove("ini");
  casa.apply(this,arguments);
  if(P.activePlan&&!S.choosePlan)arrumar();
};
var tudo=render;
render=function(){appEl.classList.remove("ini");return tudo.apply(this,arguments);};
})();
