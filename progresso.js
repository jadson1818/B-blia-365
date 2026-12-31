// Guardar e recuperar o progresso: uma cópia de tudo num arquivo que a pessoa manda para si mesma.
// O arquivo é .txt porque o compartilhar dos celulares não aceita .json.
(function(){
var ANTES="luzAntes",COPIA="luzCopia"; // progresso de antes da última recuperação; dia da última cópia
function ler(k){try{return localStorage.getItem(k);}catch(e){return null;}}
function dataBr(d){return /^\d{4}-\d\d-\d\d$/.test(d||"")?d.split("-").reverse().join("/"):"";}
function capitulos(p){return Object.keys((p.j&&p.j.lidos)||{}).length;}
function resumo(p){
  var c=capitulos(p),n=(p.favorites||[]).length,m=(p.journal||[]).length;
  return c+(c===1?" capítulo lido":" capítulos lidos")+", "+n+(n===1?" versículo destacado":" versículos destacados")+" e "+m+(m===1?" nota":" notas");
}
function arquivo(){
  var hoje=todayStr(0);
  return new File(["Cópia do progresso do Luz Diária, feita em "+dataBr(hoje)+". Não mude nada neste arquivo.\n"+JSON.stringify({app:"luz-diaria",v:1,data:hoje,P:P})],"luz-diaria-progresso-"+hoje+".txt",{type:"text/plain"});
}
function baixar(f){
  var a=document.createElement("a");a.href=URL.createObjectURL(f);a.download=f.name;document.body.append(a);a.click();a.remove();
  setTimeout(function(){URL.revokeObjectURL(a.href);},60000);
}
function pronto(){try{localStorage.setItem(COPIA,todayStr(0));}catch(e){}render();}
function guardar(){
  saveState();
  var f=arquivo();
  if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(function(){});
  if(matchMedia("(pointer:coarse)").matches&&navigator.canShare&&navigator.canShare({files:[f]}))
    navigator.share({files:[f]}).then(pronto).catch(function(e){if(e.name!=="AbortError"){baixar(f);pronto();}});
  else{baixar(f);pronto();}
}
// só aceita uma cópia inteira e do formato certo
function abrirCopia(t){
  var c=JSON.parse(t.slice(t.indexOf("{")),function(k,v){return k==="__proto__"?undefined:v;}),p=c.P,obj=function(o){return !!o&&typeof o==="object"&&!Array.isArray(o);};
  if(c.app!=="luz-diaria"||c.v!==1||!obj(p)||!obj(p.plans)||!Array.isArray(p.favorites)||!Array.isArray(p.journal))throw 0;
  if(p.activePlan&&!PLANS.some(function(x){return x.id===p.activePlan;}))throw 0;
  if(p.j&&(!obj(p.j)||!obj(p.j.lidos)))throw 0;
  // números e nomes do app nunca têm sinais de código
  var resto=Object.assign({},p,{favorites:0,journal:0});
  if(p.j)resto.j=Object.assign({},p.j,{nome:0,grupo:0});
  if(/[<>]/.test(JSON.stringify(resto)))throw 0;
  return c;
}
function janela(h){modalEl.innerHTML='<div class="modal-backdrop"><div class="modal-sheet" role="dialog" aria-label="Recuperar progresso">'+h+'</div></div>';}
function trocar(texto,antes){
  try{localStorage.setItem(ANTES,antes);localStorage.setItem(STATE_KEY,texto);}
  catch(e){alert("Não foi possível recuperar. Seu progresso continua como estava.");return;}
  location.reload();
}
function recuperar(f){
  f.text().then(abrirCopia).then(function(c){
    var menos=capitulos(c.P)<capitulos(P);
    janela('<h2>Recuperar progresso?</h2><p style="margin-top:12px"><b>Na cópia'+(dataBr(c.data)?' de '+dataBr(c.data):'')+'</b><br>'+resumo(c.P)+'</p><p style="margin:12px 0"><b>Neste aparelho agora</b><br>'+resumo(P)+'</p>'+
      '<div class="notice">'+(menos?'<b>Atenção: a cópia tem menos capítulos que este aparelho.</b><br>':'')+'A cópia entra no lugar do progresso deste aparelho. Se mudar de ideia, dá para desfazer.</div>'+
      '<button class="btn" style="margin-top:14px" data-prog="usar">Usar a cópia</button><button class="btn soft" style="margin-top:10px" data-close-modal="1">Cancelar</button>');
    modalEl.querySelector("[data-prog=usar]").onclick=function(){trocar(JSON.stringify(c.P),JSON.stringify(P));};
  }).catch(function(){
    janela('<h2>Este arquivo não serve</h2><p style="margin:12px 0">Escolha o arquivo que começa com <b>luz-diaria-progresso</b>. Seu progresso continua como estava.</p><button class="btn soft" data-close-modal="1">Fechar</button>');
  });
}
function escolher(){
  var i=document.createElement("input");i.type="file";i.accept=".txt,text/plain";
  i.onchange=function(){if(i.files[0])recuperar(i.files[0]);};
  i.click();
}
function desfazer(){
  var a=ler(ANTES);if(!a)return;
  janela('<h2>Desfazer a recuperação?</h2><p style="margin:12px 0">O app volta para o progresso de antes: '+resumo(JSON.parse(a))+'.</p><button class="btn" data-prog="voltar">Desfazer</button><button class="btn soft" style="margin-top:10px" data-close-modal="1">Cancelar</button>');
  modalEl.querySelector("[data-prog=voltar]").onclick=function(){trocar(a,JSON.stringify(P));};
}
document.addEventListener("click",function(e){
  var b=e.target.closest&&e.target.closest("[data-prog]");if(!b)return;
  var a=b.dataset.prog;
  if(a==="guardar")guardar();else if(a==="escolher")escolher();else if(a==="desfazer")desfazer();
});
var casa=renderHome;
renderHome=function(){
  casa.apply(this,arguments);
  var d=document.createElement("div"),dia=dataBr(ler(COPIA));
  if(!P.activePlan){
    // celular novo: recuperar antes de escolher um plano
    d.innerHTML='<button class="btn soft" style="margin-top:16px" data-prog="escolher">Já uso o app: recuperar meu progresso</button>';
  }else if(!S.choosePlan){
    d.className="card";
    d.innerHTML='<h3>💾 Guardar meu progresso</h3><p class="muted" style="margin:6px 0 12px">Faça uma cópia e mande para você mesmo. Se trocar de celular, é só recuperar. A cópia leva também as notas do seu Diário.</p>'+
      (dia?'<p style="color:var(--sage);font-weight:700;margin-bottom:12px">✅ Última cópia: '+dia+'</p>':'')+
      '<button class="btn" data-prog="guardar">Guardar cópia</button><button class="btn soft" style="margin-top:12px" data-prog="escolher">Recuperar de uma cópia</button>'+
      (ler(ANTES)?'<button class="back" style="margin:12px 0 0" data-prog="desfazer">Desfazer a última recuperação</button>':'');
  }else return;
  appEl.append(d);
};
})();
